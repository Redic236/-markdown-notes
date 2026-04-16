import { useMemo } from 'react';
import { extractHeadings } from '../../utils/headingId';

interface Props {
  content: string;
}

export function TableOfContents({ content }: Props) {
  const headings = useMemo(() => extractHeadings(content), [content]);

  if (headings.length === 0) return null;

  const minLevel = Math.min(...headings.map((h) => h.level));

  return (
    <nav className="px-4 py-3 flex-1 min-w-0">
      <div className="text-[10px] font-semibold text-[var(--text-tertiary)] mb-1.5 uppercase tracking-widest">
        目录
      </div>
      <ul className="space-y-0.5 text-[11px] max-h-36 overflow-auto">
        {headings.map((h) => (
          <li
            key={h.id}
            style={{ paddingLeft: `${(h.level - minLevel) * 10}px` }}
          >
            <a
              href={`#${h.id}`}
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] block truncate py-0.5 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(h.id);
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
