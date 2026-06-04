/**
 * 缓存存储 - 处理底层存储操作
 */

import { config } from '../../config';
import { logger } from '../../utils/logger';
import type { CacheMetadata, CacheEntry } from '../../types/cache';

export class CacheStorage {
  private readonly prefix = config.cache.prefix;

  /**
   * 获取存储键
   */
  private getKey(key: string): string {
    return this.prefix + key;
  }

  /**
   * 保存缓存元数据
   */
  saveMetadata(metadata: CacheMetadata): void {
    try {
      localStorage.setItem(this.getKey('metadata'), JSON.stringify(metadata));
    } catch (error) {
      logger.warn('Failed to save cache metadata:', error);
    }
  }

  /**
   * 加载缓存元数据
   */
  loadMetadata(): CacheMetadata | null {
    try {
      const data = localStorage.getItem(this.getKey('metadata'));
      if (!data) return null;
      return JSON.parse(data) as CacheMetadata;
    } catch (error) {
      logger.warn('Failed to load cache metadata:', error);
      return null;
    }
  }

  /**
   * 保存缓存索引
   */
  saveIndex<T extends CacheEntry>(key: string, cache: Map<string, T>): void {
    const data: Record<string, T> = {};
    cache.forEach((entry, url) => {
      data[url] = entry;
    });

    try {
      localStorage.setItem(this.getKey(key), JSON.stringify(data));
    } catch (error) {
      logger.warn('Failed to save cache index:', error);
    }
  }

  /**
   * 加载缓存索引
   */
  loadIndex<T extends CacheEntry>(key: string): Map<string, T> {
    const cache = new Map<string, T>();
    
    try {
      const data = localStorage.getItem(this.getKey(key));
      if (!data) return cache;
      
      const parsed = JSON.parse(data) as Record<string, T>;
      Object.entries(parsed).forEach(([url, entry]) => {
        cache.set(url, entry);
      });
    } catch (error) {
      logger.warn('Failed to load cache index:', error);
    }
    
    return cache;
  }

  /**
   * 清除所有缓存数据
   */
  clearAll(): void {
    const keys = ['metadata', 'icons', 'wallpapers', 'last_check'];
    keys.forEach(key => {
      localStorage.removeItem(this.getKey(key));
    });
  }

  /**
   * 更新最后检查时间
   */
  updateLastCheckTime(): void {
    localStorage.setItem(this.getKey('last_check'), Date.now().toString());
  }

  /**
   * 获取最后检查时间
   */
  getLastCheckTime(): number | null {
    const data = localStorage.getItem(this.getKey('last_check'));
    if (!data) return null;
    const parsed = parseInt(data, 10);
    return isNaN(parsed) ? null : parsed;
  }

  /**
   * 是否应该检查完整性
   */
  shouldCheckIntegrity(): boolean {
    const lastCheck = this.getLastCheckTime();
    if (!lastCheck) return true;
    return Date.now() - lastCheck > config.cache.checkInterval;
  }
}

export const cacheStorage = new CacheStorage();
