import { useNoteState, useNoteUi, useNoteActions } from '../../hooks/useNotes';

export function TagBar() {
  const { allTags } = useNoteState();
  const { activeTag } = useNoteUi();
  const { setActiveTag } = useNoteActions();

  if (allTags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1 px-3 py-1.5 border-b" style={{ borderColor: 'var(--border)' }}>
      <button
        onClick={() => setActiveTag(null)}
        className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
          activeTag === null
            ? 'bg-[var(--accent)] text-white'
            : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
        }`}
      >
        全部
      </button>
      {allTags.map((tag) => (
        <button
          key={tag}
          onClick={() => setActiveTag(activeTag === tag ? null : tag)}
          className={`px-2 py-0.5 rounded text-[10px] transition-colors ${
            activeTag === tag
              ? 'bg-[var(--accent)] text-white'
              : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
