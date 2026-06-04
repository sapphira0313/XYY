/**
 * 应用全局状态管理 Context
 */

import { createContext, useContext, useReducer, useCallback, useEffect, type ReactNode } from 'react';
import { logger } from '../utils/logger';
import { websiteService } from '../services/website';
import { localStorageRepository } from '../repositories/LocalStorageRepository';
import { DEFAULT_WEBSITE_GROUPS } from '../data/navigation';
import type { WebsiteGroup, Website } from '../types/navigation';
import type { AppState, AppError } from '../types/state';

// 初始状态
const initialState: AppState = {
  websiteGroups: DEFAULT_WEBSITE_GROUPS,
  activeGroupId: DEFAULT_WEBSITE_GROUPS[0]?.id ?? '',
  activeSectionId: null,
  isLoading: false,
  isSyncing: false,
  error: null,
};

// Action 类型
type AppAction =
  | { type: 'SET_WEBSITE_GROUPS'; payload: WebsiteGroup[] }
  | { type: 'SET_ACTIVE_GROUP'; payload: string }
  | { type: 'SET_ACTIVE_SECTION'; payload: string | null }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_SYNCING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: AppError | null }
  | { type: 'UPDATE_WEBSITE'; payload: { groupId: string; website: Website } }
  | { type: 'DELETE_WEBSITE'; payload: { groupId: string; websiteId: string } };

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_WEBSITE_GROUPS':
      return { ...state, websiteGroups: action.payload };
    
    case 'SET_ACTIVE_GROUP':
      return { ...state, activeGroupId: action.payload };
    
    case 'SET_ACTIVE_SECTION':
      return { ...state, activeSectionId: action.payload };
    
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_SYNCING':
      return { ...state, isSyncing: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    
    case 'UPDATE_WEBSITE':
      return {
        ...state,
        websiteGroups: state.websiteGroups.map((group: WebsiteGroup) =>
          group.id === action.payload.groupId
            ? {
                ...group,
                websites: group.websites.map((w: Website) =>
                  w.id === action.payload.website.id ? action.payload.website : w
                ),
              }
            : group
        ),
      };
    
    case 'DELETE_WEBSITE':
      return {
        ...state,
        websiteGroups: state.websiteGroups.map((group: WebsiteGroup) =>
          group.id === action.payload.groupId
            ? {
                ...group,
                websites: group.websites.filter((w: Website) => w.id !== action.payload.websiteId),
              }
            : group
        ),
      };
    
    default:
      return state;
  }
}

// Context 类型
interface AppContextValue extends AppState {
  // 网站操作
  setWebsiteGroups: (groups: WebsiteGroup[]) => void;
  setActiveGroupId: (id: string) => void;
  setActiveSection: (id: string | null) => void;
  refreshData: () => Promise<void>;
  syncToCloud: () => Promise<void>;
  
  // 编辑操作
  updateWebsite: (groupId: string, website: Website) => void;
  deleteWebsite: (groupId: string, websiteId: string) => void;
  
  // 错误处理
  clearError: () => void;
}

// 创建 Context
const AppContext = createContext<AppContextValue | null>(null);

// Provider 组件
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // 设置网站分组
  const setWebsiteGroups = useCallback((groups: WebsiteGroup[]) => {
    dispatch({ type: 'SET_WEBSITE_GROUPS', payload: groups });
    localStorageRepository.saveWebsiteGroups(groups);
  }, []);

  // 设置活动分组
  const setActiveGroupId = useCallback((id: string) => {
    dispatch({ type: 'SET_ACTIVE_GROUP', payload: id });
  }, []);

  // 设置活动分区
  const setActiveSection = useCallback((id: string | null) => {
    dispatch({ type: 'SET_ACTIVE_SECTION', payload: id });
  }, []);

  // 刷新数据
  const refreshData = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const groups = await websiteService.loadWebsiteGroups();
      setWebsiteGroups(groups);
    } catch (error) {
      logger.error('Failed to refresh data:', error);
      dispatch({
        type: 'SET_ERROR',
        payload: {
          code: 'REFRESH_ERROR',
          message: 'Failed to refresh data',
          timestamp: Date.now(),
        },
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [setWebsiteGroups]);

  // 同步到云端
  const syncToCloud = useCallback(async () => {
    dispatch({ type: 'SET_SYNCING', payload: true });
    try {
      const success = await websiteService.syncAllToSupabase(state.websiteGroups);
      if (!success) {
        dispatch({
          type: 'SET_ERROR',
          payload: {
            code: 'SYNC_ERROR',
            message: 'Failed to sync to cloud',
            timestamp: Date.now(),
          },
        });
      }
    } catch (error) {
      logger.error('Failed to sync to cloud:', error);
      dispatch({
        type: 'SET_ERROR',
        payload: {
          code: 'SYNC_ERROR',
          message: 'Failed to sync to cloud',
          timestamp: Date.now(),
        },
      });
    } finally {
      dispatch({ type: 'SET_SYNCING', payload: false });
    }
  }, [state.websiteGroups]);

  // 更新网站
  const updateWebsite = useCallback((groupId: string, website: Website) => {
    dispatch({ type: 'UPDATE_WEBSITE', payload: { groupId, website } });
  }, []);

  // 删除网站
  const deleteWebsite = useCallback((groupId: string, websiteId: string) => {
    dispatch({ type: 'DELETE_WEBSITE', payload: { groupId, websiteId } });
  }, []);

  // 清除错误
  const clearError = useCallback(() => {
    dispatch({ type: 'SET_ERROR', payload: null });
  }, []);

  // 初始化：从本地存储加载数据
  useEffect(() => {
    const localGroups = localStorageRepository.getWebsiteGroups();
    if (localGroups && localGroups.length > 0) {
      dispatch({ type: 'SET_WEBSITE_GROUPS', payload: localGroups });
    }
  }, []);

  // 同步：仅当本地无数据时从 Supabase 同步
  useEffect(() => {
    const syncFromSupabase = async () => {
      if (localStorageRepository.hasLocalData()) {
        return;
      }
      
      try {
        const groups = await websiteService.loadWebsiteGroups();
        if (groups.length > 0) {
          setWebsiteGroups(groups);
        }
      } catch (error) {
        logger.debug('Supabase sync failed, continuing with local cache');
      }
    };
    
    const timer = setTimeout(syncFromSupabase, 3000);
    return () => clearTimeout(timer);
  }, [setWebsiteGroups]);

  const value: AppContextValue = {
    ...state,
    setWebsiteGroups,
    setActiveGroupId,
    setActiveSection,
    refreshData,
    syncToCloud,
    updateWebsite,
    deleteWebsite,
    clearError,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Hook
export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}

// 导出类型
export type { AppContextValue };
