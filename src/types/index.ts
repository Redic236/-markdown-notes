export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface NoteState {
  notes: Note[];
  currentNoteId: string | null;
  searchTerm: string;
}

export type NoteAction =
  | { type: 'LOAD_NOTES'; payload: Note[] }
  | { type: 'ADD_NOTE'; payload: Note }
  | { type: 'UPDATE_NOTE'; payload: { id: string; title?: string; content?: string } }
  | { type: 'DELETE_NOTE'; payload: string }
  | { type: 'SET_CURRENT_NOTE'; payload: string | null }
  | { type: 'SET_SEARCH_TERM'; payload: string };
