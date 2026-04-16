import { useNotes } from '../../hooks/useNotes';

export function TagBar() {
  const { allTags, state, setActiveTag } = useNotes();

  if (allTags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 px-3 py-2 border-b border-[var(--border)]">
      <button
        onClick={() => setActiveTag(null)}
        className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
          state.activeTag === null
            ? 'bg-[var(--accent)] text-white'
            : 'bg-[var(--bg-elevated)] text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
        }`}
      >
        全部
      </button>
      {allTags.map((tag) => (
        <button
          key={tag}
          onClick={() => setActiveTag(state.activeTag === tag ? null : tag)}
          className={`px-2 py-0.5 rounded text-[10px] font-medium transition-colors ${
            state.activeTag === tag
              ? 'bg-[var(--accent)] text-white'
              : 'bg-[var(--bg-elevated)] text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
