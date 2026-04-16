import { memo } from 'react';

interface Props {
  text: string;
  query: string;
  className?: string;
}

// 转义正则特殊字符，防止用户输入 `(` 等导致 RegExp 抛异常
function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function HighlightTextImpl({ text, query, className = '' }: Props) {
  const q = query.trim();
  if (!q) return <span className={className}>{text}</span>;

  const pattern = new RegExp(`(${escapeRegExp(q)})`, 'gi');
  const parts = text.split(pattern);

  // split 的结果：偶数索引为非匹配文本，奇数索引为匹配文本
  return (
    <span className={className}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <mark
            key={i}
            className="text-[var(--accent)] rounded px-0.5"
            style={{ background: 'var(--accent-muted)' }}
          >
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  );
}

export const HighlightText = memo(HighlightTextImpl);
