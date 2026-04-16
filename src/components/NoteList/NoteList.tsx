import { useNotes } from '../../hooks/useNotes';
import { NoteItem } from './NoteItem';

export function NoteList() {
  const { filteredNotes, state, selectNote, deleteNote } = useNotes();

  if (filteredNotes.length === 0) {
    return (
      <div className="p-6 text-xs text-[var(--text-tertiary)] text-center">
        {state.searchTerm ? '未找到匹配的笔记' : '暂无笔记'}
      </div>
    );
  }

  return (
    <div className="divide-y divide-[var(--border)]">
      {filteredNotes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          active={note.id === state.currentNoteId}
          onSelect={selectNote}
          onDelete={deleteNote}
        />
      ))}
    </div>
  );
}
