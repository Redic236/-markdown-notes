import { memo, useEffect, useRef } from 'react';
import type { Note } from '../../types';
import { HighlightText } from '../common/HighlightText';

interface Props {
  note: Note;
  active: boolean;
  searchTerm: string;
  onSelect: (id: string) => void;
  onTogglePin: (id: string) => void;
  onRequestDelete: (note: Note) => void;
}

function NoteItemImpl({ note, active, searchTerm, onSelect, onTogglePin, onRequestDelete }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active) {
      ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [active]);

  return (
    <div
      ref={ref}
      onClick={() => onSelect(note.id)}
      className={`group cursor-pointer px-3 py-2 flex items-start justify-between gap-2 transition-colors rounded-md mx-1.5 my-0.5 ${
        active
          ? 'bg-[var(--bg-active)]'
          : 'hover:bg-[var(--bg-hover)]'
      }`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          {note.pinned ? (
            <svg className="w-3 h-3 shrink-0 text-[var(--accent)]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z" />
            </svg>
          ) : (
            <svg className="w-3 h-3 shrink-0 text-[var(--text-faint)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
            </svg>
          )}
          <HighlightText
            text={note.title || '无标题笔记'}
            query={searchTerm}
            className={`text-xs truncate ${active ? 'text-[var(--accent)] font-medium' : 'text-[var(--text-secondary)]'}`}
          />
        </div>
        {note.tags.length > 0 && (
          <div className="flex gap-1 mt-1 pl-[18px]">
            {note.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-[9px] px-1.5 py-px rounded bg-[var(--bg-elevated)] text-[var(--text-faint)]">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className={`flex items-center gap-0.5 transition-opacity ${note.pinned ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onTogglePin(note.id);
          }}
          title={note.pinned ? '取消置顶' : '置顶笔记'}
          className={`p-1 -m-1 rounded transition-colors ${
            note.pinned
              ? 'text-[var(--accent)] hover:bg-[var(--bg-hover)]'
              : 'text-[var(--text-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--bg-hover)]'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill={note.pinned ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z" />
          </svg>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRequestDelete(note);
          }}
          title="删除笔记"
          className="p-1 -m-1 rounded text-[var(--text-tertiary)] hover:text-[var(--danger)] hover:bg-[var(--danger)]/10 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export const NoteItem = memo(NoteItemImpl, (prev, next) => {
  return (
    prev.active === next.active &&
    prev.note === next.note &&
    prev.searchTerm === next.searchTerm &&
    prev.onSelect === next.onSelect &&
    prev.onTogglePin === next.onTogglePin &&
    prev.onRequestDelete === next.onRequestDelete
  );
});
