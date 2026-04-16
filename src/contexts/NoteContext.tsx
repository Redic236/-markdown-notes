import { createContext, useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import type { ReactNode } from 'react';
import { v4 as uuid } from 'uuid';
import type { Note, NoteAction, NoteState } from '../types';
import { loadNotes, saveNotes } from '../utils/storage';
import { toast } from '../components/common/Toast';

const initialState: NoteState = {
  notes: [],
  currentNoteId: null,
  searchTerm: '',
};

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
      const { id, title, content } = action.payload;
      const now = new Date().toISOString();
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === id
            ? {
                ...n,
                title: title ?? n.title,
                content: content ?? n.content,
                updatedAt: now,
              }
            : n,
        ),
      };
    }
    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter((n) => n.id !== action.payload),
        currentNoteId: state.currentNoteId === action.payload ? null : state.currentNoteId,
      };
    case 'SET_CURRENT_NOTE':
      return { ...state, currentNoteId: action.payload };
    case 'SET_SEARCH_TERM':
      return { ...state, searchTerm: action.payload };
    default:
      return state;
  }
}

interface NoteContextValue {
  state: NoteState;
  currentNote: Note | null;
  filteredNotes: Note[];
  createNote: () => void;
  updateNote: (id: string, patch: { title?: string; content?: string }) => void;
  deleteNote: (id: string) => void;
  selectNote: (id: string | null) => void;
  setSearchTerm: (term: string) => void;
}

export const NoteContext = createContext<NoteContextValue | null>(null);

export function NoteProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    dispatch({ type: 'LOAD_NOTES', payload: loadNotes() });
  }, []);

  const isInitialLoad = useRef(true);

  useEffect(() => {
    if (isInitialLoad.current) {
      isInitialLoad.current = false;
      return;
    }
    try {
      saveNotes(state.notes);
      toast('已自动保存', 'success');
    } catch {
      toast('保存失败：LocalStorage 可能已满', 'error');
    }
  }, [state.notes]);

  const createNote = useCallback(() => {
    const now = new Date().toISOString();
    const note: Note = {
      id: uuid(),
      title: '无标题笔记',
      content: '',
      createdAt: now,
      updatedAt: now,
    };
    dispatch({ type: 'ADD_NOTE', payload: note });
  }, []);

  const updateNote = useCallback(
    (id: string, patch: { title?: string; content?: string }) => {
      dispatch({ type: 'UPDATE_NOTE', payload: { id, ...patch } });
    },
    [],
  );

  const deleteNote = useCallback((id: string) => {
    dispatch({ type: 'DELETE_NOTE', payload: id });
  }, []);

  const selectNote = useCallback((id: string | null) => {
    dispatch({ type: 'SET_CURRENT_NOTE', payload: id });
  }, []);

  const setSearchTerm = useCallback((term: string) => {
    dispatch({ type: 'SET_SEARCH_TERM', payload: term });
  }, []);

  const currentNote = useMemo(
    () => state.notes.find((n) => n.id === state.currentNoteId) ?? null,
    [state.notes, state.currentNoteId],
  );

  const filteredNotes = useMemo(() => {
    const term = state.searchTerm.trim().toLowerCase();
    const sorted = [...state.notes].sort((a, b) =>
      b.updatedAt.localeCompare(a.updatedAt),
    );
    if (!term) return sorted;
    return sorted.filter(
      (n) =>
        n.title.toLowerCase().includes(term) ||
        n.content.toLowerCase().includes(term),
    );
  }, [state.notes, state.searchTerm]);

  const value: NoteContextValue = {
    state,
    currentNote,
    filteredNotes,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
    setSearchTerm,
  };

  return <NoteContext.Provider value={value}>{children}</NoteContext.Provider>;
}
