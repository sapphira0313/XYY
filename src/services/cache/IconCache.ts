/**
 * 图标缓存服务
 */

import { config } from '../../config';
import { cacheStorage } from './CacheStorage';
import type { IconCacheEntry } from '../../types/cache';

const GOOGLE_FAVICON_REGEX = /^https?:\/\/www\.google\.com\/s2\/favicons/;

export class IconCacheService {
  private cache = new Map<string, IconCacheEntry>();
  private isLoaded = false;

  /**
   * 初始化缓存
   */
  async initialize(): Promise<void> {
    if (this.isLoaded) return;
    this.cache = cacheStorage.loadIndex<IconCacheEntry>('icons');
    this.filterGoogleFavicons();
    this.isLoaded = true;
  }

  /**
   * 过滤 Google Favicon URL
   */
  private filterGoogleFavicons(): void {
    let needsSave = false;
    this.cache.forEach((_, url) => {
      if (GOOGLE_FAVICON_REGEX.test(url)) {
        this.cache.delete(url);
        needsSave = true;
      }
    });
    if (needsSave) {
      this.save();
    }
  }

  /**
   * 保存缓存
   */
  private save(): void {
    cacheStorage.saveIndex('icons', this.cache);
  }

  /**
   * 判断是否为 SVG URL
   */
  private isSvgUrl(url: string): boolean {
    const lowerUrl = url.toLowerCase();
    return lowerUrl.endsWith('.svg') || lowerUrl.includes('.svg?') || lowerUrl.includes('/svg/');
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
   * 缓存图标
   */
  async cacheIcon(originalUrl: string, forceRetry = false): Promise<string> {
    const cached = this.cache.get(originalUrl);
    
    // 返回已缓存的
    if (!forceRetry && cached && cached.status === 'cached' && cached.cachedBase64) {
      return cached.cachedBase64;
    }

    // 跳过失败次数过多的
    if (!forceRetry && cached && cached.status === 'error' && cached.retryCount >= 3) {
      return originalUrl;
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), config.cache.fetchTimeout);
      
      let base64: string;
      
      if (this.isSvgUrl(originalUrl)) {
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
        
        const text = await response.text();
        base64 = `data:image/svg+xml,${encodeURIComponent(text)}`;
      } else {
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
        base64 = await this.blobToBase64(blob);
      }
      
      const entry: IconCacheEntry = {
        originalUrl,
        cachedBase64: base64,
        timestamp: Date.now(),
        size: base64.length,
        status: 'cached',
        retryCount: 0,
      };

      this.cache.set(originalUrl, entry);
      this.save();
      
      return base64;
    } catch (error) {
      const existingEntry = this.cache.get(originalUrl);
      const retryCount = (existingEntry?.retryCount || 0) + 1;
      
      const entry: IconCacheEntry = {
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
   * 获取缓存的图标
   */
  getCached(originalUrl: string): string | null {
    const cached = this.cache.get(originalUrl);
    if (cached && cached.status === 'cached' && cached.cachedBase64) {
      return cached.cachedBase64;
    }
    return null;
  }

  /**
   * 检查图标是否失败
   */
  isFailed(originalUrl: string): boolean {
    const cached = this.cache.get(originalUrl);
    return cached?.status === 'error' && cached.retryCount >= 3;
  }

  /**
   * 标记图标为失败
   */
  markFailed(originalUrl: string): void {
    const existingEntry = this.cache.get(originalUrl);
    const entry: IconCacheEntry = {
      originalUrl,
      cachedBase64: existingEntry?.cachedBase64 || null,
      timestamp: Date.now(),
      size: existingEntry?.size || 0,
      status: 'error',
      retryCount: 3,
    };
    this.cache.set(originalUrl, entry);
  }

  /**
   * 重置失败的图标
   */
  resetFailed(originalUrl: string): void {
    const cached = this.cache.get(originalUrl);
    if (cached && cached.status === 'error') {
      this.cache.delete(originalUrl);
    }
  }

  /**
   * 设置缓存图标
   */
  setCached(originalUrl: string, cachedBase64: string): void {
    const entry: IconCacheEntry = {
      originalUrl,
      cachedBase64,
      timestamp: Date.now(),
      size: cachedBase64.length,
      status: 'cached',
      retryCount: 0,
    };
    this.cache.set(originalUrl, entry);
  }

  /**
   * 清除单个缓存
   */
  clear(url: string): void {
    this.cache.delete(url);
    this.save();
  }

  /**
   * 预加载所有图标
   */
  async preloadAll(iconUrls: string[]): Promise<void> {
    const batchSize = config.api.batchSize;
    
    for (let i = 0; i < iconUrls.length; i += batchSize) {
      const batch = iconUrls.slice(i, i + batchSize);
      const promises = batch.map(url => this.cacheIcon(url));
      await Promise.allSettled(promises);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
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

export const iconCacheService = new IconCacheService();
