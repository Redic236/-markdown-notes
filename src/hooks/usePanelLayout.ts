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

export const FILE_LIST_MIN = 180;
export const FILE_LIST_MAX = 480;
export const EDITOR_RATIO_MIN = 0.2;
export const EDITOR_RATIO_MAX = 0.8;

function loadLayout(): PanelLayout {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_LAYOUT;
    return { ...DEFAULT_LAYOUT, ...JSON.parse(raw) };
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
    setLayout((l) => ({
      ...l,
      fileListWidth: Math.max(FILE_LIST_MIN, Math.min(FILE_LIST_MAX, width)),
    }));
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
    setEditorRatio,
    toggleFileList,
    toggleEditor,
    togglePreview,
    resetLayout,
  };
}
