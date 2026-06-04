/**
 * 编辑状态管理 Context
 */

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Website } from '../types/navigation';
import type { GroupData } from '../lib/supabase';
import type { EditState } from '../types/state';

// Context 类型
interface EditContextValue extends EditState {
  // 操作
  openWebsiteEditor: (website: Website | null) => void;
  closeWebsiteEditor: () => void;
  openGroupEditor: (group: GroupData | null) => void;
  closeGroupEditor: () => void;
}

// 创建 Context
const EditContext = createContext<EditContextValue | null>(null);

// Provider 组件
export function EditProvider({ children }: { children: ReactNode }) {
  const [isWebsiteEditorOpen, setIsWebsiteEditorOpen] = useState(false);
  const [isGroupEditorOpen, setIsGroupEditorOpen] = useState(false);
  const [editingWebsite, setEditingWebsite] = useState<Website | null>(null);
  const [editingGroup, setEditingGroup] = useState<GroupData | null>(null);

  const openWebsiteEditor = useCallback((website: Website | null) => {
    setEditingWebsite(website);
    setIsWebsiteEditorOpen(true);
  }, []);

  const closeWebsiteEditor = useCallback(() => {
    setIsWebsiteEditorOpen(false);
    setEditingWebsite(null);
  }, []);

  const openGroupEditor = useCallback((group: GroupData | null) => {
    setEditingGroup(group);
    setIsGroupEditorOpen(true);
  }, []);

  const closeGroupEditor = useCallback(() => {
    setIsGroupEditorOpen(false);
    setEditingGroup(null);
  }, []);

  const value: EditContextValue = {
    isWebsiteEditorOpen,
    isGroupEditorOpen,
    editingWebsite,
    editingGroup,
    openWebsiteEditor,
    closeWebsiteEditor,
    openGroupEditor,
    closeGroupEditor,
  };

  return <EditContext.Provider value={value}>{children}</EditContext.Provider>;
}

// Hook
export function useEditContext() {
  const context = useContext(EditContext);
  if (!context) {
    throw new Error('useEditContext must be used within EditProvider');
  }
  return context;
}
