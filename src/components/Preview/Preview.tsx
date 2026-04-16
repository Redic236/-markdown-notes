import { useDeferredValue, useMemo } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight, oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useNotes } from '../../hooks/useNotes';
import { useTheme } from '../../hooks/useTheme';
import { usePreviewStyle } from '../../hooks/usePreviewStyle';
import { TableOfContents } from './TableOfContents';
import { createHeadingIdResolver } from '../../utils/headingId';

export function Preview() {
  const { currentNote } = useNotes();
  const { theme } = useTheme();
  const { style, styles, setPreviewStyle } = usePreviewStyle();

  if (!currentNote) {
    return (
      <div className="h-full flex flex-col items-center justify-center gap-2 text-[var(--text-faint)]">
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
        </svg>
        <span className="text-xs">实时预览</span>
      </div>
    );
  }

  const codeStyle = theme === 'dark' ? oneDark : oneLight;
  const rawContent = currentNote.content || '_（空笔记）_';
  const content = useDeferredValue(rawContent);

  // 每次内容变化生成一个新的 resolver —— 按 Markdown 源码顺序给标题分配去重 id
  const resolveId = useMemo(() => createHeadingIdResolver(content), [content]);

  const heading = (Tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') =>
    function Heading({ children, ...props }: ComponentPropsWithoutRef<typeof Tag>) {
      const text = typeof children === 'string' ? children : String(children);
      const id = resolveId(text);
      return <Tag id={id} {...props}>{children}</Tag>;
    };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex items-center border-b" style={{ borderColor: 'var(--border)' }}>
        <TableOfContents content={currentNote.content} />
        <div className="px-3 py-2 shrink-0">
          <select
            value={style.id}
            onChange={(e) => setPreviewStyle(e.target.value)}
            className="text-[10px] bg-transparent text-[var(--text-tertiary)] border rounded px-1.5 py-0.5 focus:outline-none"
            style={{ borderColor: 'var(--border)' }}
          >
            {styles.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className={`flex-1 overflow-auto p-6 ${style.prose} max-w-none`}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: heading('h1'),
            h2: heading('h2'),
            h3: heading('h3'),
            h4: heading('h4'),
            h5: heading('h5'),
            h6: heading('h6'),
            code({ inline, className, children, ...props }: any) {
              const match = /language-(\w+)/.exec(className || '');
              const code = String(children).replace(/\n$/, '');
              if (!inline && match) {
                return (
                  <SyntaxHighlighter
                    language={match[1]}
                    style={codeStyle}
                    PreTag="div"
                    showLineNumbers
                    customStyle={{ margin: '1em 0', borderRadius: '0.5rem', fontSize: '0.8em' }}
                  >
                    {code}
                  </SyntaxHighlighter>
                );
              }
              return <code className={className} {...props}>{children}</code>;
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
