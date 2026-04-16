import { useNoteUi, useNoteActions } from '../../hooks/useNotes';

export function SearchBar() {
  const { searchTerm } = useNoteUi();
  const { setSearchTerm } = useNoteActions();
  return (
    <div className="relative">
      <svg
        className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[var(--text-faint)]"
        fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        type="search"
        placeholder="搜索笔记..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full pl-7 pr-3 py-1.5 text-xs rounded bg-[var(--bg-elevated)] text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]/40 transition-shadow"
      />
    </div>
  );
}
