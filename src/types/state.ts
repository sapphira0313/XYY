/**
 * 应用状态类型定义
 */

import type { WebsiteGroup, Website } from './navigation';
import type { GroupData } from '../lib/supabase';

// 应用错误
export interface AppError {
  code: string;
  message: string;
  timestamp: number;
}

// 加载状态
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// 应用状态
export interface AppState {
  // 网站数据
  websiteGroups: WebsiteGroup[];
  activeGroupId: string;
  activeSectionId: string | null;
  
  // 加载状态
  isLoading: boolean;
  isSyncing: boolean;
  
  // 错误状态
  error: AppError | null;
}

// 搜索状态
export interface SearchState {
  query: string;
  engine: string;
  isDropdownOpen: boolean;
  suggestions: Website[];
}

// 编辑状态
export interface EditState {
  isWebsiteEditorOpen: boolean;
  isGroupEditorOpen: boolean;
  editingWebsite: Website | null;
  editingGroup: GroupData | null;
}

// UI 状态
export interface UIState {
  showWallpaperPreview: boolean;
  showGlobalSearch: boolean;
  globalSearchQuery: string;
}

// 应用动作
export interface AppActions {
  // 网站操作
  setActiveGroup: (id: string) => void;
  setActiveSection: (id: string | null) => void;
  refreshData: () => Promise<void>;
  syncToCloud: () => Promise<void>;
  
  // 编辑操作
  openWebsiteEditor: (website: Website | null) => void;
  closeWebsiteEditor: () => void;
  openGroupEditor: (group: GroupData | null) => void;
  closeGroupEditor: () => void;
  
  // UI 操作
  toggleWallpaperPreview: () => void;
  toggleGlobalSearch: () => void;
}
