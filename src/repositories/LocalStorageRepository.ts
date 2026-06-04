/**
 * LocalStorage 数据仓库
 * 处理所有与 localStorage 的交互
 */

import { config } from '../config';
import { logger } from '../utils/logger';
import { STORAGE_KEYS } from '../data/navigation';
import type { WebsiteGroup } from '../types/navigation';

/**
 * 本地存储仓库
 */
export class LocalStorageRepository {
  private readonly prefix = config.cache.prefix;

  /**
   * 获取存储键
   */
  private getKey(key: string): string {
    return key;
  }

  /**
   * 获取网站分组数据
   */
  getWebsiteGroups(): WebsiteGroup[] | null {
    try {
      const data = localStorage.getItem(this.getKey(STORAGE_KEYS.websiteGroups));
      if (!data) return null;
      return JSON.parse(data) as WebsiteGroup[];
    } catch (error) {
      logger.error('Failed to parse website groups from localStorage:', error);
      return null;
    }
  }

  /**
   * 保存网站分组数据
   */
  saveWebsiteGroups(groups: WebsiteGroup[]): void {
    try {
      localStorage.setItem(this.getKey(STORAGE_KEYS.websiteGroups), JSON.stringify(groups));
    } catch (error) {
      logger.error('Failed to save website groups to localStorage:', error);
    }
  }

  /**
   * 检查是否有本地数据
   */
  hasLocalData(): boolean {
    return localStorage.getItem(this.getKey(STORAGE_KEYS.websiteGroups)) !== null;
  }

  /**
   * 获取背景索引
   */
  getBackgroundIndex(): number | null {
    const data = localStorage.getItem(this.getKey(STORAGE_KEYS.backgroundIndex));
    if (!data) return null;
    const parsed = parseInt(data, 10);
    return isNaN(parsed) ? null : parsed;
  }

  /**
   * 保存背景索引
   */
  saveBackgroundIndex(index: number): void {
    localStorage.setItem(this.getKey(STORAGE_KEYS.backgroundIndex), index.toString());
  }

  /**
   * 获取缓存元数据
   */
  getCacheMetadata<T>(key: string): T | null {
    try {
      const data = localStorage.getItem(this.prefix + key);
      if (!data) return null;
      return JSON.parse(data) as T;
    } catch {
      return null;
    }
  }

  /**
   * 保存缓存元数据
   */
  saveCacheMetadata<T>(key: string, data: T): void {
    try {
      localStorage.setItem(this.prefix + key, JSON.stringify(data));
    } catch (error) {
      logger.warn('Failed to save cache metadata:', error);
    }
  }

  /**
   * 删除缓存数据
   */
  removeCacheData(key: string): void {
    localStorage.removeItem(this.prefix + key);
  }

  /**
   * 清除所有缓存
   */
  clearAllCache(): void {
    const keysToRemove = [
      'metadata',
      'icons',
      'wallpapers',
      'last_check',
    ];
    
    keysToRemove.forEach(key => {
      localStorage.removeItem(this.prefix + key);
    });
  }

  /**
   * 获取最后检查时间
   */
  getLastCheckTime(): number | null {
    const data = localStorage.getItem(this.prefix + 'last_check');
    if (!data) return null;
    const parsed = parseInt(data, 10);
    return isNaN(parsed) ? null : parsed;
  }

  /**
   * 更新最后检查时间
   */
  updateLastCheckTime(): void {
    localStorage.setItem(this.prefix + 'last_check', Date.now().toString());
  }

  /**
   * 获取手动覆盖的壁纸索引
   */
  getManualWallpaperOverride(): number | null {
    const data = localStorage.getItem(config.wallpaper.manualOverrideKey);
    if (!data) return null;
    const parsed = parseInt(data, 10);
    return isNaN(parsed) ? null : parsed;
  }

  /**
   * 设置手动覆盖的壁纸索引
   */
  setManualWallpaperOverride(index: number): void {
    localStorage.setItem(config.wallpaper.manualOverrideKey, index.toString());
  }

  /**
   * 清除手动覆盖的壁纸索引
   */
  clearManualWallpaperOverride(): void {
    localStorage.removeItem(config.wallpaper.manualOverrideKey);
  }
}

// 导出单例实例
export const localStorageRepository = new LocalStorageRepository();
