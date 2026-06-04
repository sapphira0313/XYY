/**
 * 壁纸缓存服务
 */

import { config } from '../../config';
import { logger } from '../../utils/logger';
import { cacheStorage } from './CacheStorage';
import type { WallpaperCacheEntry } from '../../types/cache';
import type { Wallpaper } from '../../types/navigation';
import { DEFAULT_WALLPAPERS } from '../../data/navigation';

export class WallpaperCacheService {
  private cache = new Map<string, WallpaperCacheEntry>();
  private isLoaded = false;

  /**
   * 初始化缓存
   */
  async initialize(): Promise<void> {
    if (this.isLoaded) return;
    this.cache = cacheStorage.loadIndex<WallpaperCacheEntry>('wallpapers');
    this.isLoaded = true;
  }

  /**
   * 保存缓存
   */
  private save(): void {
    cacheStorage.saveIndex('wallpapers', this.cache);
  }

  /**
   * Blob 转 Base64
   */
  private async blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Failed to convert blob to base64'));
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  /**
   * 缓存壁纸
   */
  async cacheWallpaper(originalUrl: string, forceRetry = false): Promise<string> {
    const cached = this.cache.get(originalUrl);
    
    if (!forceRetry && cached && cached.status === 'cached' && cached.cachedBase64) {
      return cached.cachedBase64;
    }

    if (!forceRetry && cached && cached.status === 'error' && cached.retryCount >= 3) {
      return originalUrl;
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), config.cache.fetchTimeout);
      
      const response = await fetch(originalUrl, {
        mode: 'cors',
        cache: 'force-cache',
        credentials: 'omit',
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();
      const base64 = await this.blobToBase64(blob);
      
      const entry: WallpaperCacheEntry = {
        originalUrl,
        cachedBase64: base64,
        timestamp: Date.now(),
        size: blob.size,
        status: 'cached',
        retryCount: 0,
      };

      this.cache.set(originalUrl, entry);
      this.save();
      
      return base64;
    } catch (error) {
      const existingEntry = this.cache.get(originalUrl);
      const retryCount = (existingEntry?.retryCount || 0) + 1;
      
      if (retryCount <= 1) {
        logger.debug('Failed to cache wallpaper (attempt', retryCount, '):', originalUrl);
      }
      
      const entry: WallpaperCacheEntry = {
        originalUrl,
        cachedBase64: existingEntry?.cachedBase64 || null,
        timestamp: Date.now(),
        size: existingEntry?.size || 0,
        status: 'error',
        retryCount,
      };
      
      this.cache.set(originalUrl, entry);
      return originalUrl;
    }
  }

  /**
   * 获取缓存的壁纸
   */
  getCached(originalUrl: string): string | null {
    const cached = this.cache.get(originalUrl);
    if (cached && cached.status === 'cached' && cached.cachedBase64) {
      return cached.cachedBase64;
    }
    return null;
  }

  /**
   * 预加载所有壁纸
   */
  async preloadAll(wallpapers: Wallpaper[] = DEFAULT_WALLPAPERS): Promise<void> {
    const promises = wallpapers.map(wp => this.cacheWallpaper(wp.url));
    await Promise.allSettled(promises);
  }

  /**
   * 获取缓存统计
   */
  getStats(): { count: number; cachedCount: number; totalSize: number } {
    let totalSize = 0;
    let cachedCount = 0;
    
    this.cache.forEach(entry => {
      totalSize += entry.size;
      if (entry.status === 'cached') cachedCount++;
    });

    return {
      count: this.cache.size,
      cachedCount,
      totalSize,
    };
  }
}

export const wallpaperCacheService = new WallpaperCacheService();
