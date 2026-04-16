import { useCallback, useEffect, useState } from 'react';

export interface PanelLayout {
  fileListWidth: number;
  editorRatio: number;
  fileListCollapsed: boolean;
  editorCollapsed: boolean;
  previewCollapsed: boolean;
}

const STORAGE_KEY = 'markdown-notes:panel-layout';
const DEFAULT_LAYOUT: PanelLayout = {
  fileListWidth: 224,
  editorRatio: 0.5,
  fileListCollapsed: false,
  editorCollapsed: false,
  previewCollapsed: false,
};

export const FILE_LIST_MIN = 140;
export const FILE_LIST_MAX = 480;
export const FILE_LIST_COLLAPSE_THRESHOLD = 100;
export const EDITOR_RATIO_MIN = 0.2;
export const EDITOR_RATIO_MAX = 0.8;

function loadLayout(): PanelLayout {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LAYOUT;
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) return DEFAULT_LAYOUT;
    const p = parsed as Partial<PanelLayout>;
    return {
      fileListWidth: typeof p.fileListWidth === 'number' && p.fileListWidth > 0 ? p.fileListWidth : DEFAULT_LAYOUT.fileListWidth,
      editorRatio: typeof p.editorRatio === 'number' && p.editorRatio > 0 && p.editorRatio < 1 ? p.editorRatio : DEFAULT_LAYOUT.editorRatio,
      fileListCollapsed: typeof p.fileListCollapsed === 'boolean' ? p.fileListCollapsed : DEFAULT_LAYOUT.fileListCollapsed,
      editorCollapsed: typeof p.editorCollapsed === 'boolean' ? p.editorCollapsed : DEFAULT_LAYOUT.editorCollapsed,
      previewCollapsed: typeof p.previewCollapsed === 'boolean' ? p.previewCollapsed : DEFAULT_LAYOUT.previewCollapsed,
    };
  } catch {
    return DEFAULT_LAYOUT;
  }
}

export function usePanelLayout() {
  const [layout, setLayout] = useState<PanelLayout>(loadLayout);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(layout));
  }, [layout]);

  const setFileListWidth = useCallback((width: number) => {
    setLayout((l) => {
      // 拖到阈值以下时允许临时变窄，由 commit 决定是否折叠
      const clamped = Math.min(FILE_LIST_MAX, Math.max(FILE_LIST_COLLAPSE_THRESHOLD - 40, width));
      return { ...l, fileListWidth: clamped };
    });
  }, []);

  const commitFileListWidth = useCallback(() => {
    setLayout((l) => {
      if (l.fileListWidth < FILE_LIST_COLLAPSE_THRESHOLD) {
        return { ...l, fileListCollapsed: true, fileListWidth: DEFAULT_LAYOUT.fileListWidth };
      }
      if (l.fileListWidth < FILE_LIST_MIN) {
        return { ...l, fileListWidth: FILE_LIST_MIN };
      }
      return l;
    });
  }, []);

  const setEditorRatio = useCallback((ratio: number) => {
    setLayout((l) => ({
      ...l,
      editorRatio: Math.max(EDITOR_RATIO_MIN, Math.min(EDITOR_RATIO_MAX, ratio)),
    }));
  }, []);

  const toggleFileList = useCallback(() => {
    setLayout((l) => ({ ...l, fileListCollapsed: !l.fileListCollapsed }));
  }, []);

  const toggleEditor = useCallback(() => {
    setLayout((l) => {
      if (!l.editorCollapsed && l.previewCollapsed) return l;
      return { ...l, editorCollapsed: !l.editorCollapsed };
    });
  }, []);

  const togglePreview = useCallback(() => {
    setLayout((l) => {
      if (!l.previewCollapsed && l.editorCollapsed) return l;
      return { ...l, previewCollapsed: !l.previewCollapsed };
    });
  }, []);

  const resetLayout = useCallback(() => {
    setLayout(DEFAULT_LAYOUT);
  }, []);

  return {
    layout,
    setFileListWidth,
    commitFileListWidth,
    setEditorRatio,
    toggleFileList,
    toggleEditor,
    togglePreview,
    resetLayout,
  };
}
