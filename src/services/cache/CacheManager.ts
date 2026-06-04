/**
 * 缓存管理器 - 统一入口
 * 整合图标缓存和壁纸缓存
 */

import { config } from '../../config';
import { logger } from '../../utils/logger';
import { cacheStorage } from './CacheStorage';
import { iconCacheService } from './IconCache';
import { wallpaperCacheService } from './WallpaperCache';
import type { CacheStats, CacheIntegrityResult } from '../../types/cache';
import type { WebsiteGroup, Wallpaper } from '../../types/navigation';
import { DEFAULT_WALLPAPERS } from '../../data/navigation';

export class CacheManager {
  private isInitialized = false;
  private initializationPromise: Promise<void> | null = null;
  private integrityCheckPromise: Promise<void> | null = null;

  /**
   * 初始化缓存管理器
   */
  async initialize(): Promise<void> {
    if (this.isInitialized) return;
    if (this.initializationPromise) return this.initializationPromise;

    this.initializationPromise = this._doInitialize();
    await this.initializationPromise;
    this.isInitialized = true;
  }

  private async _doInitialize(): Promise<void> {
    await this.checkVersion();
    await iconCacheService.initialize();
    await wallpaperCacheService.initialize();
  }

  /**
   * 检查缓存版本
   */
  private async checkVersion(): Promise<void> {
    const metadata = cacheStorage.loadMetadata();
    if (metadata && metadata.version !== config.cache.version) {
      logger.info('Cache version mismatch, clearing old cache');
      await this.clearAllCache();
    }
  }

  /**
   * 保存元数据
   */
  private saveMetadata(): void {
    const iconStats = iconCacheService.getStats();
    const wallpaperStats = wallpaperCacheService.getStats();
    
    cacheStorage.saveMetadata({
      version: config.cache.version,
      lastUpdated: new Date().toISOString(),
      iconCount: iconStats.count,
      wallpaperCount: wallpaperStats.count,
      lastChecked: new Date().toISOString(),
    });
  }

  /**
   * 缓存图标
   */
  async cacheIcon(url: string, forceRetry = false): Promise<string> {
    return iconCacheService.cacheIcon(url, forceRetry);
  }

  /**
   * 缓存壁纸
   */
  async cacheWallpaper(url: string, forceRetry = false): Promise<string> {
    return wallpaperCacheService.cacheWallpaper(url, forceRetry);
  }

  /**
   * 获取缓存的图标
   */
  getCachedIcon(url: string): string | null {
    return iconCacheService.getCached(url);
  }

  /**
   * 获取缓存的壁纸
   */
  getCachedWallpaper(url: string): string | null {
    return wallpaperCacheService.getCached(url);
  }

  /**
   * 预加载所有图标
   */
  async preloadAllIcons(websiteGroups: WebsiteGroup[]): Promise<void> {
    const allIconUrls = new Set<string>();
    
    websiteGroups.forEach(group => {
      group.websites.forEach(site => {
        if (site.icon) {
          allIconUrls.add(site.icon);
        }
      });
    });

    await iconCacheService.preloadAll(Array.from(allIconUrls));
    this.saveMetadata();
  }

  /**
   * 预加载所有壁纸
   */
  async preloadAllWallpapers(wallpapers: Wallpaper[] = DEFAULT_WALLPAPERS): Promise<void> {
    await wallpaperCacheService.preloadAll(wallpapers);
    this.saveMetadata();
  }

  /**
   * 检查图标是否失败
   */
  isIconFailed(url: string): boolean {
    return iconCacheService.isFailed(url);
  }

  /**
   * 标记图标为失败
   */
  markIconFailed(url: string): void {
    iconCacheService.markFailed(url);
  }

  /**
   * 重置失败的图标
   */
  resetFailedIcon(url: string): void {
    iconCacheService.resetFailed(url);
  }

  /**
   * 设置缓存图标
   */
  setCachedIcon(url: string, base64: string): void {
    iconCacheService.setCached(url, base64);
  }

  /**
   * 清除图标缓存
   */
  clearIconCache(url: string): void {
    iconCacheService.clear(url);
  }

  /**
   * 获取缓存统计
   */
  getCacheStats(): CacheStats {
    const iconStats = iconCacheService.getStats();
    const wallpaperStats = wallpaperCacheService.getStats();
    
    return {
      icons: iconStats.count,
      wallpapers: wallpaperStats.count,
      totalSize: iconStats.totalSize + wallpaperStats.totalSize,
      cachedIcons: iconStats.cachedCount,
      cachedWallpapers: wallpaperStats.cachedCount,
    };
  }

  /**
   * 检查缓存完整性
   */
  checkCacheIntegrity(websiteGroups: WebsiteGroup[]): CacheIntegrityResult {
    const missing: string[] = [];
    const needsRetry: string[] = [];
    const errors: string[] = [];

    // 检查图标
    const allIconUrls = new Set<string>();
    websiteGroups.forEach(group => {
      group.websites.forEach(site => {
        if (site.icon) {
          allIconUrls.add(site.icon);
        }
      });
    });

    allIconUrls.forEach(url => {
      const cached = this.getCachedIcon(url);
      if (!cached) {
        if (this.isIconFailed(url)) {
          // 已经失败多次，跳过
        } else {
          missing.push(url);
        }
      }
    });

    // 检查壁纸
    DEFAULT_WALLPAPERS.forEach(wp => {
      const cached = this.getCachedWallpaper(wp.url);
      if (!cached) {
        missing.push(wp.url);
      }
    });

    return { missing, needsRetry, errors };
  }

  /**
   * 修复缓存
   */
  async repairCache(urls: string[]): Promise<void> {
    const batchSize = 3;
    
    for (let i = 0; i < urls.length; i += batchSize) {
      const batch = urls.slice(i, i + batchSize);
      const promises: Promise<unknown>[] = [];

      batch.forEach(url => {
        if (DEFAULT_WALLPAPERS.some(wp => wp.url === url)) {
          promises.push(this.cacheWallpaper(url, true));
        } else {
          promises.push(this.cacheIcon(url, true));
        }
      });

      await Promise.allSettled(promises);
      await new Promise(resolve => setTimeout(resolve, 200));
    }

    this.saveMetadata();
  }

  /**
   * 检查并修复缓存
   */
  async checkAndRepairCache(websiteGroups: WebsiteGroup[]): Promise<void> {
    if (this.integrityCheckPromise) return this.integrityCheckPromise;
    
    if (!cacheStorage.shouldCheckIntegrity()) {
      return;
    }

    this.integrityCheckPromise = this._doCheckAndRepair(websiteGroups);
    await this.integrityCheckPromise;
    this.integrityCheckPromise = null;
  }

  private async _doCheckAndRepair(websiteGroups: WebsiteGroup[]): Promise<void> {
    const { missing, needsRetry } = this.checkCacheIntegrity(websiteGroups);
    
    if (missing.length === 0 && needsRetry.length === 0) {
      cacheStorage.updateLastCheckTime();
      this.saveMetadata();
      return;
    }

    await this.repairCache([...missing, ...needsRetry]);
    cacheStorage.updateLastCheckTime();
  }

  /**
   * 清除所有缓存
   */
  async clearAllCache(): Promise<void> {
    cacheStorage.clearAll();
    this.isInitialized = false;
    this.initializationPromise = null;
  }

  /**
   * 初始化并检查
   */
  async initializeAndCheck(websiteGroups: WebsiteGroup[]): Promise<void> {
    await this.initialize();
    await this.checkAndRepairCache(websiteGroups);
  }
}

// 导出单例
export const cacheManager = new CacheManager();
