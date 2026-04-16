import type { Note } from '../../types';

interface Props {
  note: Note;
  active: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NoteItem({ note, active, onSelect, onDelete }: Props) {
  return (
    <div
      onClick={() => onSelect(note.id)}
      className={`group cursor-pointer px-3 py-2 flex items-start justify-between gap-2 transition-colors rounded-md mx-1.5 my-0.5 ${
        active
          ? 'bg-[var(--bg-active)]'
          : 'hover:bg-[var(--bg-hover)]'
      }`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <svg className="w-3 h-3 shrink-0 text-[var(--text-faint)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
          </svg>
          <span className={`text-xs truncate ${active ? 'text-[var(--accent)] font-medium' : 'text-[var(--text-secondary)]'}`}>
            {note.title || '无标题笔记'}
          </span>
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
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (confirm(`确定要删除笔记「${note.title || '无标题'}」吗？`)) {
            onDelete(note.id);
          }
        }}
        className="opacity-0 group-hover:opacity-100 text-[10px] text-[var(--danger)] transition-opacity mt-0.5"
      >
        &times;
      </button>
    </div>
  );
}
