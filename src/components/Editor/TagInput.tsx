import { useState } from 'react';

interface Props {
  tags: string[];
  onChange: (tags: string[]) => void;
}

export function TagInput({ tags, onChange }: Props) {
  const [input, setInput] = useState('');

  const addTag = () => {
    const tag = input.trim();
    if (tag && !tags.includes(tag)) {
      onChange([...tags, tag]);
    }
    setInput('');
  };

  const removeTag = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5 px-3 py-1.5 border-b" style={{ borderColor: 'var(--border)' }}>
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[var(--accent-muted)] text-[var(--accent)] text-[10px] font-medium"
        >
          {tag}
          <button onClick={() => removeTag(tag)} className="hover:text-[var(--danger)] transition-colors">
            &times;
          </button>
        </span>
      ))}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            addTag();
          }
        }}
        placeholder="添加标签…"
        className="flex-1 min-w-[60px] text-[10px] py-0.5 bg-transparent text-[var(--text-secondary)] placeholder:text-[var(--text-faint)] focus:outline-none"
      />
    </div>
  );
}
