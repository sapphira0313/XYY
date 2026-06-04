/**
 * 网站服务
 * 处理网站和分组的业务逻辑
 */

import { logger } from '../../utils/logger';
import { websiteRepository, groupRepository } from '../../repositories';
import { GROUP_SECTIONS, DEFAULT_WEBSITE_GROUPS } from '../../data/navigation';
import type { WebsiteGroup } from '../../types/navigation';
import type { WebsiteData, GroupData } from '../../lib/supabase';

/**
 * 网站服务类
 */
export class WebsiteService {
  /**
   * 获取所有网站分组
   */
  async getAllGroups(): Promise<WebsiteGroup[]> {
    const [websites, groups] = await Promise.all([
      websiteRepository.fetchAll(),
      groupRepository.fetchAll(),
    ]);

    if (websites.length === 0 || groups.length === 0) {
      return DEFAULT_WEBSITE_GROUPS;
    }

    return this.convertToWebsiteGroups(websites);
  }

  /**
   * 从 Supabase 数据转换为 WebsiteGroup
   */
  private convertToWebsiteGroups(websites: WebsiteData[]): WebsiteGroup[] {
    const allWebsites = websites.map(website => ({
      id: website.id,
      name: website.name,
      url: website.url,
      icon: website.icon,
      position: website.position,
      type: (website.type || website.group_id || 'home') as typeof GROUP_SECTIONS[number]['id'],
    }));
    
    return [{
      id: 'all',
      name: '全部',
      websites: allWebsites,
    }];
  }

  /**
   * 创建或更新网站
   */
  async upsertWebsite(website: Omit<WebsiteData, 'created_at' | 'updated_at'>): Promise<boolean> {
    const sections = GROUP_SECTIONS.map(s => s.id);
    let groupId = website.group_id as typeof GROUP_SECTIONS[number]['id'];
    
    if (!sections.includes(groupId)) {
      const section = GROUP_SECTIONS.find(s => s.id === website.type);
      groupId = section?.id || 'home';
    }
    
    return websiteRepository.upsert({ ...website, group_id: groupId });
  }

  /**
   * 删除网站
   */
  async deleteWebsite(id: string): Promise<boolean> {
    return websiteRepository.delete(id);
  }

  /**
   * 更新网站位置
   */
  async updatePositions(updates: { id: string; position: number }[]): Promise<boolean> {
    return websiteRepository.updatePositions(updates);
  }

  /**
   * 创建或更新分组
   */
  async upsertGroup(group: Omit<GroupData, 'created_at' | 'updated_at'>): Promise<boolean> {
    return groupRepository.upsert(group);
  }

  /**
   * 删除分组
   */
  async deleteGroup(id: string): Promise<boolean> {
    return groupRepository.delete(id);
  }

  /**
   * 同步所有数据到 Supabase
   */
  async syncAllToSupabase(groups: WebsiteGroup[]): Promise<boolean> {
    try {
      // 同步所有分组
      const groupPromises = groups.map(group => {
        const groupData: GroupData = {
          id: group.id,
          name: group.name,
          position: 0,
        };
        return this.upsertGroup(groupData);
      });
      
      const groupResults = await Promise.all(groupPromises);
      
      if (groupResults.some(success => !success)) {
        logger.warn('Failed to sync some groups to Supabase');
        return false;
      }
      
      // 收集并同步所有网站
      const allWebsites: Omit<WebsiteData, 'created_at' | 'updated_at'>[] = [];
      groups.forEach(group => {
        group.websites.forEach(website => {
          allWebsites.push({
            id: website.id,
            name: website.name,
            url: website.url,
            icon: website.icon,
            position: website.position || 0,
            type: website.type || 'home',
            group_id: group.id,
          });
        });
      });
      
      const websitePromises = allWebsites.map(website => 
        this.upsertWebsite(website)
      );
      
      const websiteResults = await Promise.all(websitePromises);
      
      if (websiteResults.some(success => !success)) {
        logger.warn('Failed to sync some websites to Supabase');
        return false;
      }
      
      return true;
    } catch (error) {
      logger.warn('Failed to sync all data to Supabase:', error);
      return false;
    }
  }

  /**
   * 同步默认数据
   */
  async syncDefaultData(): Promise<void> {
    try {
      const existingGroups = await groupRepository.fetchAll();
      
      if (existingGroups.length === 0) {
        for (let i = 0; i < GROUP_SECTIONS.length; i++) {
          const section = GROUP_SECTIONS[i];
          const success = await this.upsertGroup({
            id: section.id,
            name: section.name,
            position: i,
          });
          if (!success) {
            logger.warn('Failed to sync group, skipping remaining sync');
            return;
          }
        }
      }
      
      const existingWebsites = await websiteRepository.fetchAll();
      const existingIds = new Set(existingWebsites.map(w => w.id));
      
      for (const group of DEFAULT_WEBSITE_GROUPS) {
        for (const website of group.websites) {
          if (!existingIds.has(website.id)) {
            const section = GROUP_SECTIONS.find(s => s.id === website.type);
            const groupId = section?.id || 'home';
            const success = await this.upsertWebsite({
              id: website.id,
              name: website.name,
              url: website.url,
              icon: website.icon,
              position: website.position || 0,
              type: website.type || 'home',
              group_id: groupId,
            });
            if (!success) {
              logger.warn('Failed to sync website, stopping sync');
              return;
            }
          }
        }
      }
    } catch (error) {
      logger.warn('Sync failed:', error);
    }
  }

  /**
   * 从 URL 提取域名
   */
  extractDomainFromUrl(url: string): string {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname;
    } catch {
      return '';
    }
  }

  /**
   * 更新所有图标为 Google Favicon
   */
  async updateAllIconsToGoogleFavicon(): Promise<number> {
    const websites = await websiteRepository.fetchAll();
    const updates: { id: string; icon: string }[] = [];
    
    for (const website of websites) {
      const domain = this.extractDomainFromUrl(website.url);
      if (domain) {
        updates.push({
          id: website.id,
          icon: `https://www.google.com/s2/favicons?domain=${domain}&sz=64`,
        });
      }
    }
    
    return websiteRepository.updateIcons(updates);
  }

  /**
   * 加载网站分组（优先本地，然后 Supabase）
   */
  async loadWebsiteGroups(): Promise<WebsiteGroup[]> {
    try {
      const [websites, groups] = await Promise.all([
        websiteRepository.fetchAll(),
        groupRepository.fetchAll(),
      ]);
      
      if (websites.length === 0 || groups.length === 0) {
        try {
          await this.syncDefaultData();
          const [updatedWebsites] = await Promise.all([
            websiteRepository.fetchAll(),
            groupRepository.fetchAll(),
          ]);
          if (updatedWebsites.length > 0) {
            return this.convertToWebsiteGroups(updatedWebsites);
          }
        } catch (syncError) {
          logger.error('Failed to sync default data, falling back to local:', syncError);
        }
        return DEFAULT_WEBSITE_GROUPS;
      }
      
      return this.convertToWebsiteGroups(websites);
    } catch (error) {
      logger.error('Failed to load from Supabase, falling back to local:', error);
      return DEFAULT_WEBSITE_GROUPS;
    }
  }
}

// 导出单例
export const websiteService = new WebsiteService();
