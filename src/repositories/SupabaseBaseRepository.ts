/**
 * Supabase 数据仓库基类
 * 减少重复代码
 */

import { supabase } from '../lib/supabase';
import { logger } from '../utils/logger';

export abstract class SupabaseBaseRepository<T extends { id: string }> {
  protected abstract readonly tableName: string;

  protected createAbortController(): { controller: AbortController; timeoutId: ReturnType<typeof setTimeout> } {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    return { controller, timeoutId };
  }

  async fetchAll(): Promise<T[]> {
    try {
      const { controller, timeoutId } = this.createAbortController();
      
      const { data, error } = await supabase
        .from(this.tableName)
        .select('*')
        .order('position', { ascending: true })
        .abortSignal(controller.signal as any);
      
      clearTimeout(timeoutId);
      
      if (error) {
        logger.warn(`Failed to fetch ${this.tableName}:`, error);
        return [];
      }
      
      return data || [];
    } catch (err: any) {
      logger.warn(`Failed to fetch ${this.tableName}:`, err?.message || err);
      return [];
    }
  }

  async upsert(item: any): Promise<boolean> {
    try {
      const { controller, timeoutId } = this.createAbortController();
      
      const { error } = await supabase
        .from(this.tableName)
        .upsert(item, { onConflict: 'id' })
        .abortSignal(controller.signal as any);
      
      clearTimeout(timeoutId);
      
      if (error) {
        logger.warn(`Failed to upsert in ${this.tableName}:`, error);
        return false;
      }
      
      return true;
    } catch {
      return false;
    }
  }

  async delete(id: string): Promise<boolean> {
    try {
      const { controller, timeoutId } = this.createAbortController();
      
      const { error } = await supabase
        .from(this.tableName)
        .delete()
        .eq('id', id)
        .abortSignal(controller.signal as any);
      
      clearTimeout(timeoutId);
      
      if (error) {
        logger.warn(`Failed to delete from ${this.tableName}:`, error);
        return false;
      }
      
      return true;
    } catch {
      return false;
    }
  }
}
