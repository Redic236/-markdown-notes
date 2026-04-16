import type { ComponentPropsWithoutRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight, oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useNotes } from '../../hooks/useNotes';
import { useTheme } from '../../hooks/useTheme';
import { TableOfContents } from './TableOfContents';

function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function HeadingRenderer(Tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') {
  return function Heading({ children, ...props }: ComponentPropsWithoutRef<typeof Tag>) {
    const text = String(children);
    const id = headingId(text);
    return <Tag id={id} {...props}>{children}</Tag>;
  };
}

export function Preview() {
  const { currentNote } = useNotes();
  const { theme } = useTheme();

  if (!currentNote) {
    return (
      <div className="h-full flex items-center justify-center text-sm text-gray-400">
        实时预览区域
      </div>
    );
  }

  const codeStyle = theme === 'dark' ? oneDark : oneLight;
  const content = currentNote.content || '_（空笔记）_';

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <TableOfContents content={currentNote.content} />
      <div className="flex-1 overflow-auto p-6 prose prose-sm dark:prose-invert max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            h1: HeadingRenderer('h1'),
            h2: HeadingRenderer('h2'),
            h3: HeadingRenderer('h3'),
            h4: HeadingRenderer('h4'),
            h5: HeadingRenderer('h5'),
            h6: HeadingRenderer('h6'),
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
                    customStyle={{
                      margin: '1em 0',
                      borderRadius: '0.375rem',
                      fontSize: '0.85em',
                    }}
                  >
                    {code}
                  </SyntaxHighlighter>
                );
              }
              return (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
