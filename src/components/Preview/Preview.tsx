import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight, oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useNotes } from '../../hooks/useNotes';
import { useTheme } from '../../hooks/useTheme';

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

  return (
    <div className="h-full overflow-auto p-6 prose prose-sm dark:prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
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
        {currentNote.content || '_（空笔记）_'}
      </ReactMarkdown>
    </div>
  );
}
