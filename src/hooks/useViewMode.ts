import { useCallback } from 'react';
import type { PanelLayout } from './usePanelLayout';

export type ViewMode = 'edit' | 'read' | 'split';

export function getViewMode(layout: PanelLayout): ViewMode {
  if (layout.previewCollapsed && !layout.editorCollapsed) return 'edit';
  if (layout.editorCollapsed && !layout.previewCollapsed) return 'read';
  return 'split';
}

interface UseViewModeArgs {
  layout: PanelLayout;
  toggleEditor: () => void;
  togglePreview: () => void;
}

export function useViewMode({ layout, toggleEditor, togglePreview }: UseViewModeArgs) {
  const mode = getViewMode(layout);

  const setMode = useCallback((next: ViewMode) => {
    if (next === mode) return;

    if (next === 'edit') {
      if (layout.editorCollapsed) toggleEditor();
      if (!layout.previewCollapsed) togglePreview();
    } else if (next === 'read') {
      if (layout.previewCollapsed) togglePreview();
      if (!layout.editorCollapsed) toggleEditor();
    } else {
      if (layout.editorCollapsed) toggleEditor();
      if (layout.previewCollapsed) togglePreview();
    }
  }, [mode, layout, toggleEditor, togglePreview]);

  return { mode, setMode };
}
