/**
 * 壁纸服务
 * 处理壁纸相关的业务逻辑
 */

import { localStorageRepository } from '../../repositories/LocalStorageRepository';
import { cacheManager } from '../cache';
import { DEFAULT_WALLPAPERS } from '../../data/navigation';
import type { Wallpaper } from '../../types/navigation';

/**
 * 壁纸服务类
 */
export class WallpaperService {
  /**
   * 根据日期获取壁纸索引
   */
  getIndexByDate(): number {
    if (DEFAULT_WALLPAPERS.length === 0) {
      return 0;
    }
    
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - startOfYear.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    
    return dayOfYear % DEFAULT_WALLPAPERS.length;
  }

  /**
   * 获取初始壁纸索引
   */
  getInitialIndex(): number {
    const manualOverride = localStorageRepository.getManualWallpaperOverride();
    if (manualOverride !== null && manualOverride >= 0 && manualOverride < DEFAULT_WALLPAPERS.length) {
      return manualOverride;
    }
    return this.getIndexByDate();
  }

  /**
   * 应用壁纸
   */
  apply(index: number): void {
    if (DEFAULT_WALLPAPERS.length === 0) {
      return;
    }

    const normalizedIndex = this.normalizeIndex(index);
    const wallpaper = DEFAULT_WALLPAPERS[normalizedIndex];

    try {
      const cachedUrl = cacheManager.getCachedWallpaper(wallpaper.url);
      document.body.style.backgroundImage = `url('${cachedUrl || wallpaper.url}')`;
    } catch {
      document.body.style.backgroundImage = `url('${wallpaper.url}')`;
    }
    
    localStorageRepository.saveBackgroundIndex(normalizedIndex);
  }

  /**
   * 规范化索引
   */
  normalizeIndex(index: number): number {
    return ((index % DEFAULT_WALLPAPERS.length) + DEFAULT_WALLPAPERS.length) % DEFAULT_WALLPAPERS.length;
  }

  /**
   * 设置壁纸索引
   */
  setIndex(index: number): void {
    const normalizedIndex = this.normalizeIndex(index);
    this.apply(normalizedIndex);
    localStorageRepository.setManualWallpaperOverride(normalizedIndex);
  }

  /**
   * 清除手动覆盖
   */
  clearManualOverride(): void {
    localStorageRepository.clearManualWallpaperOverride();
  }

  /**
   * 获取下一个壁纸索引
   */
  getNextIndex(currentIndex: number): number {
    return (currentIndex + 1) % DEFAULT_WALLPAPERS.length;
  }

  /**
   * 获取所有壁纸
   */
  getAll(): Wallpaper[] {
    return DEFAULT_WALLPAPERS;
  }

  /**
   * 根据索引获取壁纸
   */
  getByIndex(index: number): Wallpaper | null {
    const normalizedIndex = this.normalizeIndex(index);
    return DEFAULT_WALLPAPERS[normalizedIndex] || null;
  }
}

// 导出单例
export const wallpaperService = new WallpaperService();
