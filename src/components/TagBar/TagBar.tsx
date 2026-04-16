import { useNotes } from '../../hooks/useNotes';

export function TagBar() {
  const { allTags, state, setActiveTag } = useNotes();

  if (allTags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 px-3 py-2 border-b border-gray-200 dark:border-gray-700">
      <button
        onClick={() => setActiveTag(null)}
        className={`px-2 py-0.5 rounded-full text-xs ${
          state.activeTag === null
            ? 'bg-blue-600 text-white'
            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
        }`}
      >
        全部
      </button>
      {allTags.map((tag) => (
        <button
          key={tag}
          onClick={() => setActiveTag(state.activeTag === tag ? null : tag)}
          className={`px-2 py-0.5 rounded-full text-xs ${
            state.activeTag === tag
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
          }`}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
