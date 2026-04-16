import { useEffect, useState } from 'react';
import { useNoteActions, useNoteState, useNoteUi } from '../../hooks/useNotes';
import type { Note } from '../../types';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { toastWithAction } from '../common/Toast';
import { NoteItem } from './NoteItem';

export function NoteList() {
  const { filteredNotes, currentNote } = useNoteState();
  const { searchTerm } = useNoteUi();
  const { selectNote, deleteNote, restoreNote, togglePin } = useNoteActions();
  const [pendingDelete, setPendingDelete] = useState<Note | null>(null);

  const doDelete = (note: Note) => {
    deleteNote(note.id);
    toastWithAction(
      `已删除「${(note.title || '无标题笔记').slice(0, 20)}」`,
      '撤销',
      () => restoreNote(note),
      6000,
    );
  };

  // 列表范围的键盘导航：上下切换、Enter 打开、Delete 删除
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // 在输入框里不拦截方向键
      const target = e.target as HTMLElement;
      if (target.matches('input, textarea, select, [contenteditable="true"]')) return;
      if (filteredNotes.length === 0) return;

      const currentIndex = filteredNotes.findIndex((n) => n.id === currentNote?.id);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = currentIndex < 0 ? 0 : Math.min(filteredNotes.length - 1, currentIndex + 1);
        selectNote(filteredNotes[next].id);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = currentIndex < 0 ? 0 : Math.max(0, currentIndex - 1);
        selectNote(filteredNotes[prev].id);
      } else if (e.key === 'Delete' && currentNote) {
        e.preventDefault();
        setPendingDelete(currentNote);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [filteredNotes, currentNote, selectNote]);

  if (filteredNotes.length === 0) {
    return (
      <div className="p-6 text-xs text-[var(--text-tertiary)] text-center">
        {searchTerm ? '未找到匹配的笔记' : '暂无笔记'}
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
            active={note.id === currentNote?.id}
            searchTerm={searchTerm}
            onSelect={selectNote}
            onTogglePin={togglePin}
            onRequestDelete={setPendingDelete}
          />
        ))}
      </div>
      <ConfirmDialog
        open={pendingDelete !== null}
        title="删除笔记？"
        description={`「${(pendingDelete?.title || '无标题笔记').slice(0, 40)}」将被删除，可在通知中撤销。`}
        confirmText="删除"
        danger
        onConfirm={() => {
          if (pendingDelete) doDelete(pendingDelete);
          setPendingDelete(null);
        }}
        onCancel={() => setPendingDelete(null)}
      />
    </>
  );
}
