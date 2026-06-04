/**
 * 搜索功能模块 - 自定义 Hook
 */

import { useState, useCallback, useRef } from 'react';
import { config } from '../../config';
import { SEARCH_ENGINES } from '../../data/navigation';
import type { Website } from '../../types/navigation';

/**
 * 搜索功能 Hook
 */
export function useSearchFeature() {
  const [query, setQuery] = useState('');
  const [engine, setEngine] = useState<string>('baidu');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const engines = SEARCH_ENGINES;
  const currentEngine = engines[engine] || engines.baidu;

  // 切换下拉菜单
  const toggleDropdown = useCallback(() => {
    setIsDropdownOpen(prev => !prev);
  }, []);

  // 选择搜索引擎
  const selectEngine = useCallback((engineKey: string) => {
    setEngine(engineKey);
    setIsDropdownOpen(false);
  }, []);

  // 执行搜索
  const performSearch = useCallback(() => {
    if (query.trim()) {
      const searchUrl = currentEngine.url + encodeURIComponent(query.trim());
      window.open(searchUrl, '_blank', 'noopener,noreferrer');
      setQuery('');
    }
  }, [query, currentEngine]);

  // 生成搜索建议
  const generateSuggestions = useCallback((websites: Website[]): Website[] => {
    if (!query.trim() || query.length < config.search.minQueryLength) {
      return [];
    }

    const lowerQuery = query.toLowerCase();
    return websites
      .filter(site => 
        site.name.toLowerCase().includes(lowerQuery) || 
        site.url.toLowerCase().includes(lowerQuery)
      )
      .slice(0, config.search.maxSuggestions);
  }, [query]);

  // 选择建议
  const selectSuggestion = useCallback((website: Website) => {
    setQuery('');
    window.open(website.url, '_blank', 'noopener,noreferrer');
  }, []);

  return {
    query,
    setQuery,
    engine,
    currentEngine,
    engines,
    isDropdownOpen,
    toggleDropdown,
    selectEngine,
    performSearch,
    generateSuggestions,
    selectSuggestion,
    containerRef,
    inputRef,
  };
}

/**
 * 全局搜索功能 Hook
 */
export function useGlobalSearchFeature() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setQuery('');
  }, []);

  const toggle = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  return {
    isOpen,
    query,
    setQuery,
    open,
    close,
    toggle,
  };
}
