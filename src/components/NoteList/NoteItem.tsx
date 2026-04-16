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
      className={`group cursor-pointer px-3 py-2.5 flex items-start justify-between gap-2 transition-colors ${
        active
          ? 'bg-[var(--accent-muted)] border-l-2 border-l-[var(--accent)]'
          : 'border-l-2 border-l-transparent hover:bg-[var(--bg-hover)]'
      }`}
    >
      <div className="min-w-0 flex-1">
        <div className={`text-xs font-medium truncate ${active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
          {note.title || '无标题笔记'}
        </div>
        <div className="text-[10px] text-[var(--text-tertiary)] mt-0.5">
          {new Date(note.updatedAt).toLocaleString('zh-CN')}
        </div>
        {note.tags.length > 0 && (
          <div className="flex gap-1 mt-1">
            {note.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] text-[var(--text-tertiary)]">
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
        className="opacity-0 group-hover:opacity-100 text-[10px] text-[var(--danger)] hover:text-[var(--danger)] transition-opacity mt-0.5"
      >
        删除
      </button>
    </div>
  );
}
