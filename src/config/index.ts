/**
 * 应用配置管理
 * 集中管理所有环境变量和配置项
 */

export const config = {
  // API 配置
  api: {
    timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 8000,
    retryCount: Number(import.meta.env.VITE_RETRY_COUNT) || 3,
    batchSize: Number(import.meta.env.VITE_BATCH_SIZE) || 5,
  },

  // 缓存配置
  cache: {
    version: import.meta.env.VITE_CACHE_VERSION || '1.3.0',
    prefix: 'zhiniao_cache_',
    checkInterval: 24 * 60 * 60 * 1000, // 24小时
    fetchTimeout: 8000, // 8秒超时
  },

  // Supabase 配置
  supabase: {
    url: import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co',
    anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key',
  },

  // 应用配置
  app: {
    name: 'zhiniao-navigation',
    basePath: import.meta.env.VITE_BASE_PATH || '/',
  },

  // 搜索配置
  search: {
    minQueryLength: 1,
    maxSuggestions: 10,
    maxResults: 20,
  },

  // 壁纸配置
  wallpaper: {
    manualOverrideKey: 'wallpaper_manual_override',
  },
} as const;

// 类型导出
export type ApiConfig = typeof config.api;
export type CacheConfig = typeof config.cache;
export type SupabaseConfig = typeof config.supabase;
export type AppConfig = typeof config.app;
export type SearchConfig = typeof config.search;
export type WallpaperConfig = typeof config.wallpaper;
