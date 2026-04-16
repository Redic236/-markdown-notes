export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NoteState {
  notes: Note[];
  currentNoteId: string | null;
  searchTerm: string;
  activeTag: string | null;
}

export type NoteAction =
  | { type: 'LOAD_NOTES'; payload: Note[] }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: { id: string; title?: string; content?: string; tags?: string[] } }
  | { type: 'TOGGLE_PIN'; payload: string }
  | { type: 'DELETE_NOTE'; payload: string }
  | { type: 'RESTORE_NOTE'; payload: Note }
  | { type: 'SET_CURRENT_NOTE'; payload: string | null }
  | { type: 'SET_SEARCH_TERM'; payload: string }
  | { type: 'SET_ACTIVE_TAG'; payload: string | null };
