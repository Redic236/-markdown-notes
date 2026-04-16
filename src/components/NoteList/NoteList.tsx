import { useNotes } from '../../hooks/useNotes';
import { NoteItem } from './NoteItem';

export function NoteList() {
  const { filteredNotes, state, selectNote, deleteNote } = useNotes();

  if (filteredNotes.length === 0) {
    return (
      <div className="p-4 text-sm text-gray-500 text-center">
        {state.searchTerm ? '未找到匹配的笔记' : '暂无笔记，点击 + 新建'}
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100">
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
