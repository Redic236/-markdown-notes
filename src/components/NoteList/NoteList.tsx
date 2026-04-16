import { useState } from 'react';
import { useNotes } from '../../hooks/useNotes';
import type { Note } from '../../types';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { NoteItem } from './NoteItem';

export function NoteList() {
  const { filteredNotes, state, selectNote, deleteNote } = useNotes();
  const [pendingDelete, setPendingDelete] = useState<Note | null>(null);

  if (filteredNotes.length === 0) {
    return (
      <div className="p-6 text-xs text-[var(--text-tertiary)] text-center">
        {state.searchTerm ? '未找到匹配的笔记' : '暂无笔记'}
      </div>
    );
  }

  return (
    <>
      <div className="divide-y divide-[var(--border)]">
        {filteredNotes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            active={note.id === state.currentNoteId}
            onSelect={selectNote}
            onRequestDelete={setPendingDelete}
          />
        ))}
      </div>
      <ConfirmDialog
        open={pendingDelete !== null}
        title="删除笔记？"
        description={`「${pendingDelete?.title || '无标题笔记'}」将被永久删除，无法恢复。`}
        confirmText="删除"
        danger
        onConfirm={() => {
          if (pendingDelete) deleteNote(pendingDelete.id);
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  );
}
