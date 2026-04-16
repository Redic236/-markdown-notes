import { useContext } from 'react';
import { NoteContext } from '../contexts/NoteContext';

export function useNotes() {
  const ctx = useContext(NoteContext);
  if (!ctx) {
    throw new Error('useNotes 必须在 NoteProvider 内使用');
  }
  return ctx;
}
