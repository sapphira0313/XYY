/**
 * 服务层类型定义
 */

import type { Website, WebsiteGroup } from './navigation';

// 创建网站 DTO
export interface CreateWebsiteDTO {
  id: string;
  name: string;
  url: string;
  icon: string;
  position?: number;
  type?: string;
  groupId: string;
}

// 更新网站 DTO
export interface UpdateWebsiteDTO {
  name?: string;
  url?: string;
  icon?: string;
  position?: number;
  type?: string;
  groupId?: string;
}

// 创建分组 DTO
export interface CreateGroupDTO {
  id: string;
  name: string;
  position?: number;
}

// 更新分组 DTO
export interface UpdateGroupDTO {
  name?: string;
  position?: number;
}

// 服务接口
export interface IWebsiteService {
  getAll(): Promise<WebsiteGroup[]>;
  getById(id: string): Promise<Website | null>;
  create(dto: CreateWebsiteDTO): Promise<Website>;
  update(id: string, dto: UpdateWebsiteDTO): Promise<Website>;
  delete(id: string): Promise<boolean>;
  reorderPositions(updates: { id: string; position: number }[]): Promise<boolean>;
}

export interface IGroupService {
  getAll(): Promise<WebsiteGroup[]>;
  create(dto: CreateGroupDTO): Promise<WebsiteGroup>;
  update(id: string, dto: UpdateGroupDTO): Promise<WebsiteGroup>;
  delete(id: string): Promise<boolean>;
}

// 仓库接口
export interface IWebsiteRepository {
  fetchAll(): Promise<Website[]>;
  fetchById(id: string): Promise<Website | null>;
  upsert(website: Website): Promise<boolean>;
  delete(id: string): Promise<boolean>;
  updatePositions(updates: { id: string; position: number }[]): Promise<boolean>;
}

export interface IGroupRepository {
  fetchAll(): Promise<WebsiteGroup[]>;
  upsert(group: WebsiteGroup): Promise<boolean>;
  delete(id: string): Promise<boolean>;
}
