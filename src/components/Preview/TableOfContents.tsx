import { useMemo } from 'react';

interface TocItem {
  level: number;
  text: string;
  id: string;
}

interface Props {
  content: string;
}

function extractHeadings(md: string): TocItem[] {
  const lines = md.split('\n');
  const headings: TocItem[] = [];
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trimStart().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{1,6})\s+(.+)/.exec(line);
    if (match) {
      const text = match[2].trim();
      const id = text
        .toLowerCase()
        .replace(/[^\w\u4e00-\u9fff]+/g, '-')
        .replace(/^-+|-+$/g, '');
      headings.push({ level: match[1].length, text, id });
    }
  }
  return headings;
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
        {headings.map((h, i) => (
          <li
            key={`${h.id}-${i}`}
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
