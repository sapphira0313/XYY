/**
 * Supabase 数据仓库
 * 处理所有与 Supabase 的直接交互
 */

import { supabase } from '../lib/supabase';
import { logger } from '../utils/logger';
import { SupabaseBaseRepository } from './SupabaseBaseRepository';
import type { WebsiteData, GroupData } from '../lib/supabase';

/**
 * 网站数据仓库
 */
export class SupabaseWebsiteRepository extends SupabaseBaseRepository<WebsiteData> {
  protected readonly tableName = 'websites';

  /**
   * 批量更新网站位置
   */
  async updatePositions(websites: { id: string; position: number }[]): Promise<boolean> {
    try {
      for (const website of websites) {
        const { controller, timeoutId } = this.createAbortController();
        
        const { error } = await supabase
          .from(this.tableName)
          .update({ position: website.position })
          .eq('id', website.id)
          .abortSignal(controller.signal as any);
        
        clearTimeout(timeoutId);
        
        if (error) {
          logger.warn('Failed to update website position:', error);
          return false;
        }
      }
      
      return true;
    } catch (error) {
      logger.warn('Failed to update website positions:', error);
      return false;
    }
  }

  /**
   * 批量更新图标
   */
  async updateIcons(updates: { id: string; icon: string }[]): Promise<number> {
    let updatedCount = 0;
    
    for (const update of updates) {
      const { controller, timeoutId } = this.createAbortController();
      
      const { error } = await supabase
        .from(this.tableName)
        .update({ icon: update.icon })
        .eq('id', update.id)
        .abortSignal(controller.signal as any);
      
      clearTimeout(timeoutId);
      
      if (!error) {
        updatedCount++;
      }
    }
    
    return updatedCount;
  }
}

/**
 * 分组数据仓库
 */
export class SupabaseGroupRepository extends SupabaseBaseRepository<GroupData> {
  protected readonly tableName = 'groups';
}

// 导出单例实例
export const websiteRepository = new SupabaseWebsiteRepository();
export const groupRepository = new SupabaseGroupRepository();
