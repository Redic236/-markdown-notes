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
      className={`group cursor-pointer px-3 py-2 border-b border-gray-100 dark:border-gray-700 flex items-start justify-between gap-2 ${
        active ? 'bg-blue-50 dark:bg-blue-900/30' : 'hover:bg-gray-50 dark:hover:bg-gray-700/50'
      }`}
    >
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium truncate">{note.title || '无标题笔记'}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          {new Date(note.updatedAt).toLocaleString('zh-CN')}
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (confirm(`确定要删除笔记「${note.title || '无标题'}」吗？`)) {
            onDelete(note.id);
          }
        }}
        className="opacity-0 group-hover:opacity-100 text-xs text-red-500 hover:text-red-700"
      >
        删除
      </button>
    </div>
  );
}
