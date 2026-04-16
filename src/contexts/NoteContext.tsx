import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { v4 as uuid } from 'uuid';
import type { Note, NoteAction, NoteState } from '../types';
import { loadNotes, saveNotes } from '../utils/storage';
import { toast } from '../components/common/Toast';

const initialState: NoteState = {
  notes: [],
  currentNoteId: null,
  searchTerm: '',
  activeTag: null,
};

const SAVE_DEBOUNCE_MS = 400;

function reducer(state: NoteState, action: NoteAction): NoteState {
  switch (action.type) {
    case 'LOAD_NOTES':
      return { ...state, notes: action.payload };
    case 'ADD_NOTE':
      return {
        ...state,
        notes: [action.payload, ...state.notes],
        currentNoteId: action.payload.id,
      };
    case 'UPDATE_NOTE': {
      const { id, title, content, tags } = action.payload;
      const now = new Date().toISOString();
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === id
            ? {
                ...n,
                title: title ?? n.title,
                content: content ?? n.content,
                tags: tags ?? n.tags,
                updatedAt: now,
              }
            : n,
        ),
      };
    }
    case 'TOGGLE_PIN':
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === action.payload ? { ...n, pinned: !n.pinned } : n,
        ),
      };
    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter((n) => n.id !== action.payload),
        currentNoteId: state.currentNoteId === action.payload ? null : state.currentNoteId,
      };
    case 'RESTORE_NOTE':
      return { ...state, notes: [action.payload, ...state.notes] };
    case 'SET_CURRENT_NOTE':
      return { ...state, currentNoteId: action.payload };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    case 'SET_ACTIVE_TAG':
      return { ...state, activeTag: action.payload };
    default:
      return state;
  }
}

export type SaveStatus = 'idle' | 'saving' | 'saved';

// ── 拆分后的三个 context：
//   - NoteStateContext: 订阅者 = 依赖 notes/currentNote/筛选结果 的组件
//   - NoteActionsContext: 订阅者 = 仅调用 action 的组件（Header 按钮等），永不重渲染
//   - NoteUiContext: 轻量 UI 状态（搜索词、活跃标签、saveStatus、focusToken）

interface StateValue {
  notes: Note[];
  currentNote: Note | null;
  filteredNotes: Note[];
  allTags: string[];
}

interface UiValue {
  searchTerm: string;
  activeTag: string | null;
  saveStatus: SaveStatus;
  focusTitleToken: number;
}

export interface ActionsValue {
  createNote: () => void;
  updateNote: (id: string, patch: { title?: string; content?: string; tags?: string[] }) => void;
  togglePin: (id: string) => void;
  deleteNote: (id: string) => void;
  restoreNote: (note: Note) => void;
  selectNote: (id: string | null) => void;
  setSearchTerm: (term: string) => void;
  setActiveTag: (tag: string | null) => void;
}

export const NoteStateContext = createContext<StateValue | null>(null);
export const NoteUiContext = createContext<UiValue | null>(null);
export const NoteActionsContext = createContext<ActionsValue | null>(null);

export function NoteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [focusTitleToken, setFocusTitleToken] = useState(0);
  const isInitialLoad = useRef(true);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    dispatch({ type: 'LOAD_NOTES', payload: loadNotes() });
  }, []);

  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    setSaveStatus('saving');
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      try {
        saveNotes(state.notes);
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 1500);
      } catch {
        toast('保存失败：LocalStorage 可能已满', 'error');
        setSaveStatus('idle');
      }
    }, SAVE_DEBOUNCE_MS);

    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [state.notes]);

  useEffect(() => {
    const flush = () => {
      if (saveTimer.current) {
        clearTimeout(saveTimer.current);
        try { saveNotes(state.notes); } catch { /* 静默 */ }
      }
    };
    window.addEventListener('beforeunload', flush);
    return () => window.removeEventListener('beforeunload', flush);
  }, [state.notes]);

  const createNote = useCallback(() => {
    const now = new Date().toISOString();
    const note: Note = {
      id: uuid(),
      title: '无标题笔记',
      content: '',
      tags: [],
      pinned: false,
      createdAt: now,
      updatedAt: now,
    };
    dispatch({ type: 'ADD_NOTE', payload: note });
    setFocusTitleToken((t) => t + 1);
  }, []);

  const updateNote = useCallback(
    (id: string, patch: { title?: string; content?: string; tags?: string[] }) => {
      dispatch({ type: 'UPDATE_NOTE', payload: { id, ...patch } });
    },
    [],
  );

  const togglePin = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_PIN', payload: id });
  }, []);

  const deleteNote = useCallback((id: string) => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
  }, []);

  const restoreNote = useCallback((note: Note) => {
    dispatch({ type: 'RESTORE_NOTE', payload: note });
  }, []);

  const selectNote = useCallback((id: string | null) => {
    dispatch({ type: 'SET_CURRENT_NOTE', payload: id });
  }, []);

  const setSearchTerm = useCallback((term: string) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: term });
  }, []);

  const setActiveTag = useCallback((tag: string | null) => {
    dispatch({ type: 'SET_ACTIVE_TAG', payload: tag });
  }, []);

  const currentNote = useMemo(
    () => state.notes.find((n) => n.id === state.currentNoteId) ?? null,
    [state.notes, state.currentNoteId],
  );

  const allTags = useMemo(() => {
    const set = new Set<string>();
    state.notes.forEach((n) => n.tags.forEach((t) => set.add(t)));
    return [...set].sort();
  }, [state.notes]);

  const filteredNotes = useMemo(() => {
    const term = state.searchTerm.trim().toLowerCase();
    // 置顶笔记永远优先，其次按更新时间倒序
    const sorted = [...state.notes].sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return b.updatedAt.localeCompare(a.updatedAt);
    });
    return sorted.filter((n) => {
      const matchesSearch =
        !term ||
        n.title.toLowerCase().includes(term) ||
        n.content.toLowerCase().includes(term);
      const matchesTag = !state.activeTag || n.tags.includes(state.activeTag);
      return matchesSearch && matchesTag;
    });
  }, [state.notes, state.searchTerm, state.activeTag]);

  const stateValue = useMemo<StateValue>(
    () => ({ notes: state.notes, currentNote, filteredNotes, allTags }),
    [state.notes, currentNote, filteredNotes, allTags],
  );

  const uiValue = useMemo<UiValue>(
    () => ({
      searchTerm: state.searchTerm,
      activeTag: state.activeTag,
      saveStatus,
      focusTitleToken,
    }),
    [state.searchTerm, state.activeTag, saveStatus, focusTitleToken],
  );

  // actions 永远稳定（全部 useCallback 依赖 []），消费组件永不因此重渲染
  const actionsValue = useMemo<ActionsValue>(
    () => ({
      createNote,
      updateNote,
      togglePin,
      deleteNote,
      restoreNote,
      selectNote,
      setSearchTerm,
      setActiveTag,
    }),
    [createNote, updateNote, togglePin, deleteNote, restoreNote, selectNote, setSearchTerm, setActiveTag],
  );

  return (
    <NoteActionsContext.Provider value={actionsValue}>
      <NoteStateContext.Provider value={stateValue}>
        <NoteUiContext.Provider value={uiValue}>
          {children}
        </NoteUiContext.Provider>
      </NoteStateContext.Provider>
    </NoteActionsContext.Provider>
  );
}
