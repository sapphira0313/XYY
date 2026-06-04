/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_CACHE_VERSION: string;
  readonly VITE_API_TIMEOUT: string;
  readonly VITE_RETRY_COUNT: string;
  readonly VITE_BATCH_SIZE: string;
  readonly VITE_BASE_PATH: string;
  readonly VITE_LOG_LEVEL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
