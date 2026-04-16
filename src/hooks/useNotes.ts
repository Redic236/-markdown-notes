import { useContext } from 'react';
import {
  NoteActionsContext,
  NoteStateContext,
  NoteUiContext,
} from '../contexts/NoteContext';

export function useNoteState() {
  const ctx = useContext(NoteStateContext);
  if (!ctx) throw new Error('useNoteState 必须在 NoteProvider 内使用');
  return ctx;
}

export function useNoteUi() {
  const ctx = useContext(NoteUiContext);
  if (!ctx) throw new Error('useNoteUi 必须在 NoteProvider 内使用');
  return ctx;
}

export function useNoteActions() {
  const ctx = useContext(NoteActionsContext);
  if (!ctx) throw new Error('useNoteActions 必须在 NoteProvider 内使用');
  return ctx;
}

/**
 * 合并视图 —— 兼容现有调用点。
 * 新代码应优先使用 useNoteState / useNoteUi / useNoteActions，
 * 只订阅真正需要的部分以避免无谓重渲染。
 */
export function useNotes() {
  const stateValue = useNoteState();
  const ui = useNoteUi();
  const actions = useNoteActions();

  return {
    state: {
      notes: stateValue.notes,
      currentNoteId: stateValue.currentNote?.id ?? null,
      searchTerm: ui.searchTerm,
      activeTag: ui.activeTag,
    },
    currentNote: stateValue.currentNote,
    filteredNotes: stateValue.filteredNotes,
    allTags: stateValue.allTags,
    saveStatus: ui.saveStatus,
    focusTitleToken: ui.focusTitleToken,
    ...actions,
  };
}
