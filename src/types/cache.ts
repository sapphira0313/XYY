/**
 * 缓存相关类型定义
 */

// 缓存状态
export type CacheStatus = 'pending' | 'cached' | 'error';

// 缓存条目
export interface CacheEntry<T = string> {
  originalUrl: string;
  cachedBase64: T | null;
  timestamp: number;
  size: number;
  status: CacheStatus;
  retryCount: number;
}

// 图标缓存条目
export type IconCacheEntry = CacheEntry;

// 壁纸缓存条目
export type WallpaperCacheEntry = CacheEntry;

// 缓存元数据
export interface CacheMetadata {
  version: string;
  lastUpdated: string;
  iconCount: number;
  wallpaperCount: number;
  lastChecked: string;
}

// 缓存统计
export interface CacheStats {
  icons: number;
  wallpapers: number;
  totalSize: number;
  cachedIcons: number;
  cachedWallpapers: number;
}

// 缓存完整性检查结果
export interface CacheIntegrityResult {
  missing: string[];
  needsRetry: string[];
  errors: string[];
}
