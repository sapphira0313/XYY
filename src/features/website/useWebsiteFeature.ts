/**
 * 网站功能模块 - 自定义 Hook
 */

import { useCallback, useMemo } from 'react';
import { useAppContext } from '../../context/AppContext';
import { useEditContext } from '../../context/EditContext';
import { websiteService } from '../../services/website';
import { logger } from '../../utils/logger';
import { reorderWebsiteGroups } from '../../utils/navigation';
import type { Website, WebsiteGroup } from '../../types/navigation';
import type { DragEvent } from 'react';

/**
 * 网站分组管理 Hook
 */
export function useWebsiteFeature() {
  const { websiteGroups, setWebsiteGroups } = useAppContext();
  const { openWebsiteEditor, openGroupEditor } = useEditContext();

  // 当前活动分组
  const activeGroup = useMemo(() => websiteGroups[0], [websiteGroups]);

  // 拖拽开始
  const handleDragStart = useCallback(
    (event: DragEvent<HTMLAnchorElement>, groupId: string, index: number) => {
      event.dataTransfer.setData('text/plain', JSON.stringify({ groupId, index }));
    },
    []
  );

  // 拖拽经过
  const handleDragOver = useCallback((event: DragEvent<HTMLAnchorElement>) => {
    event.preventDefault();
  }, []);

  // 拖拽放下
  const handleDrop = useCallback(
    (event: DragEvent<HTMLAnchorElement>, targetGroupId: string, targetIndex: number) => {
      event.preventDefault();
      const dragData = event.dataTransfer.getData('text/plain');

      if (!dragData) return;

      try {
        const { groupId: sourceGroupId, index: sourceIndex } = JSON.parse(dragData) as {
          groupId: string;
          index: number;
        };

        // 重新排序
        const updatedGroups = reorderWebsiteGroups(
          websiteGroups,
          sourceGroupId,
          sourceIndex,
          targetGroupId,
          targetIndex
        );

        setWebsiteGroups(updatedGroups);

        // 同步位置到 Supabase
        const allWebsites: { id: string; position: number }[] = [];
        updatedGroups.forEach(group => {
          group.websites.forEach((website, index) => {
            allWebsites.push({ id: website.id, position: index });
          });
        });

        websiteService.updatePositions(allWebsites).catch(err => {
          logger.warn('Failed to sync positions to Supabase', err);
        });
      } catch (error) {
        logger.error('Failed to process drag data:', error);
      }
    },
    [websiteGroups, setWebsiteGroups]
  );

  // 编辑网站
  const handleEditWebsite = useCallback(
    (site: Website) => {
      openWebsiteEditor(site);
    },
    [openWebsiteEditor]
  );

  // 编辑分区名称
  const handleEditSection = useCallback(
    (sectionId: string, newName: string) => {
      const updatedGroups = websiteGroups.map((group: WebsiteGroup) => ({
        ...group,
        websites: group.websites.map((site: Website) => {
          if (site.type === sectionId) {
            return { ...site, sectionName: newName };
          }
          return site;
        }),
      }));

      setWebsiteGroups(updatedGroups);
    },
    [websiteGroups, setWebsiteGroups]
  );

  // 添加网站
  const handleAddWebsite = useCallback(() => {
    openWebsiteEditor(null);
  }, [openWebsiteEditor]);

  // 添加分组
  const handleAddGroup = useCallback(() => {
    openGroupEditor(null);
  }, [openGroupEditor]);

  // 保存网站后刷新
  const handleSaveWebsite = useCallback(async () => {
    try {
      const groups = await websiteService.loadWebsiteGroups();
      setWebsiteGroups(groups);
    } catch (error) {
      logger.error('Failed to reload websites:', error);
    }
  }, [setWebsiteGroups]);

  return {
    websiteGroups,
    activeGroup,
    handleDragStart,
    handleDragOver,
    handleDrop,
    handleEditWebsite,
    handleEditSection,
    handleAddWebsite,
    handleAddGroup,
    handleSaveWebsite,
  };
}
