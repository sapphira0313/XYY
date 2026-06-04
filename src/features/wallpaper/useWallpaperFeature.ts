/**
 * 壁纸功能模块 - 自定义 Hook
 */

import { useState, useCallback, useEffect } from 'react';
import { wallpaperService } from '../../services/wallpaper';
import { DEFAULT_WALLPAPERS } from '../../data/navigation';

/**
 * 壁纸轮换功能 Hook
 */
export function useWallpaperFeature() {
  const [currentIndex, setCurrentIndex] = useState(() => 
    wallpaperService.getInitialIndex()
  );

  // 应用壁纸
  useEffect(() => {
    wallpaperService.apply(currentIndex);
  }, [currentIndex]);

  // 午夜重置
  useEffect(() => {
    const now = new Date();
    const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const msUntilMidnight = endOfDay.getTime() - now.getTime();

    const timerId = setTimeout(() => {
      wallpaperService.clearManualOverride();
      const newIndex = wallpaperService.getIndexByDate();
      if (newIndex !== currentIndex) {
        setCurrentIndex(newIndex);
      }
    }, msUntilMidnight);

    return () => clearTimeout(timerId);
  }, [currentIndex]);

  // 预览下一个
  const previewNext = useCallback(() => {
    setCurrentIndex(prev => {
      const nextIndex = wallpaperService.getNextIndex(prev);
      wallpaperService.apply(nextIndex);
      return nextIndex;
    });
  }, []);

  // 设置索引
  const setIndex = useCallback((index: number) => {
    const normalizedIndex = wallpaperService.normalizeIndex(index);
    setCurrentIndex(normalizedIndex);
    wallpaperService.setIndex(normalizedIndex);
  }, []);

  return {
    currentIndex,
    previewNext,
    setIndex,
    wallpapers: DEFAULT_WALLPAPERS,
  };
}

/**
 * 壁纸预览功能 Hook
 */
export function useWallpaperPreviewFeature() {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  const select = useCallback((index: number) => {
    wallpaperService.setIndex(index);
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    open,
    close,
    select,
    wallpapers: DEFAULT_WALLPAPERS,
  };
}
