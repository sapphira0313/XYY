/**
 * API 相关类型定义
 */

// API 响应包装
export interface ApiResponse<T> {
  data: T | null;
  error: ApiError | null;
}

// API 错误
export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

// 分页请求
export interface PaginationParams {
  page?: number;
  limit?: number;
  offset?: number;
}

// 排序请求
export interface SortParams {
  field: string;
  order: 'asc' | 'desc';
}

// 位置更新
export interface PositionUpdate {
  id: string;
  position: number;
}
