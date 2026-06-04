/**
 * 搜索状态管理 Context
 */

import { createContext, useContext, useState, useCallback, useMemo, type ReactNode } from 'react';
import { config } from '../config';
import { SEARCH_ENGINES } from '../data/navigation';
import type { Website, SearchEngine } from '../types/navigation';
import type { SearchState } from '../types/state';

// Context 类型
interface SearchContextValue extends SearchState {
  engines: Record<string, SearchEngine>;
  currentEngine: SearchEngine;
  
  // 操作
  setQuery: (query: string) => void;
  setEngine: (engine: string) => void;
  toggleDropdown: () => void;
  performSearch: () => void;
  
  // Refs
  containerRef: React.RefObject<HTMLDivElement>;
  inputRef: React.RefObject<HTMLInputElement>;
}

// 创建 Context
const SearchContext = createContext<SearchContextValue | null>(null);

// Provider 组件
export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('');
  const [engine, setEngine] = useState<string>('baidu');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const engines = SEARCH_ENGINES;
  const currentEngine = engines[engine] || engines.baidu;

  const suggestions: Website[] = useMemo(() => {
    if (!query.trim() || query.length < config.search.minQueryLength) {
      return [];
    }
    // 建议列表将由外部提供
    return [];
  }, [query]);

  const toggleDropdown = useCallback(() => {
    setIsDropdownOpen(prev => !prev);
  }, []);

  const performSearch = useCallback(() => {
    if (query.trim()) {
      const searchUrl = currentEngine.url + encodeURIComponent(query.trim());
      window.open(searchUrl, '_blank', 'noopener,noreferrer');
      setQuery('');
    }
  }, [query, currentEngine]);

  const value: SearchContextValue = {
    query,
    engine,
    isDropdownOpen,
    suggestions,
    engines,
    currentEngine,
    setQuery,
    setEngine,
    toggleDropdown,
    performSearch,
    containerRef,
    inputRef,
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

// Hook
export function useSearchContext() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearchContext must be used within SearchProvider');
  }
  return context;
}

// 导入 React 用于 useRef
import React from 'react';
