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
    <nav className="border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wide">
        目录
      </div>
      <ul className="space-y-0.5 text-xs max-h-48 overflow-auto">
        {headings.map((h, i) => (
          <li
            key={`${h.id}-${i}`}
            style={{ paddingLeft: `${(h.level - minLevel) * 12}px` }}
          >
            <a
              href={`#${h.id}`}
              className="text-blue-600 dark:text-blue-400 hover:underline block truncate py-0.5"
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
