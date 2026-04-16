import { lazy, Suspense } from 'react';

const LANGUAGE_LOADERS: Record<string, () => Promise<any>> = {
  javascript: () => import('react-syntax-highlighter/dist/esm/languages/prism/javascript'),
  typescript: () => import('react-syntax-highlighter/dist/esm/languages/prism/typescript'),
  jsx: () => import('react-syntax-highlighter/dist/esm/languages/prism/jsx'),
  tsx: () => import('react-syntax-highlighter/dist/esm/languages/prism/tsx'),
  python: () => import('react-syntax-highlighter/dist/esm/languages/prism/python'),
  java: () => import('react-syntax-highlighter/dist/esm/languages/prism/java'),
  go: () => import('react-syntax-highlighter/dist/esm/languages/prism/go'),
  rust: () => import('react-syntax-highlighter/dist/esm/languages/prism/rust'),
  cpp: () => import('react-syntax-highlighter/dist/esm/languages/prism/cpp'),
  c: () => import('react-syntax-highlighter/dist/esm/languages/prism/c'),
  bash: () => import('react-syntax-highlighter/dist/esm/languages/prism/bash'),
  shell: () => import('react-syntax-highlighter/dist/esm/languages/prism/bash'),
  sh: () => import('react-syntax-highlighter/dist/esm/languages/prism/bash'),
  json: () => import('react-syntax-highlighter/dist/esm/languages/prism/json'),
  yaml: () => import('react-syntax-highlighter/dist/esm/languages/prism/yaml'),
  markdown: () => import('react-syntax-highlighter/dist/esm/languages/prism/markdown'),
  sql: () => import('react-syntax-highlighter/dist/esm/languages/prism/sql'),
  html: () => import('react-syntax-highlighter/dist/esm/languages/prism/markup'),
  xml: () => import('react-syntax-highlighter/dist/esm/languages/prism/markup'),
  css: () => import('react-syntax-highlighter/dist/esm/languages/prism/css'),
};

// 懒加载 Prism 主体 + 两套配色
const LazyHighlighter = lazy(async () => {
  const [
    { PrismAsyncLight },
    { default: oneLight },
    { default: oneDark },
  ] = await Promise.all([
    import('react-syntax-highlighter'),
    import('react-syntax-highlighter/dist/esm/styles/prism/one-light'),
    import('react-syntax-highlighter/dist/esm/styles/prism/one-dark'),
  ]);

  const loaded = new Set<string>();

  function Highlighter({ language, isDark, code }: Props) {
    const lang = language.toLowerCase();
    const loader = LANGUAGE_LOADERS[lang];
    if (loader && !loaded.has(lang)) {
      loaded.add(lang); // 乐观标记防止并发重复加载
      loader().then((m) => {
        PrismAsyncLight.registerLanguage(lang, m.default);
      });
    }
    return (
      <PrismAsyncLight
        language={lang}
        style={isDark ? oneDark : oneLight}
        PreTag="div"
        showLineNumbers
        customStyle={{ margin: '1em 0', borderRadius: '0.5rem', fontSize: '0.8em' }}
      >
        {code}
      </PrismAsyncLight>
    );
  }

  return { default: Highlighter };
});

interface Props {
  language: string;
  isDark: boolean;
  code: string;
}

export function CodeBlock(props: Props) {
  return (
    <Suspense
      fallback={
        <pre className="p-3 my-4 rounded bg-[var(--bg-elevated)] text-[0.8em] overflow-auto">
          <code>{props.code}</code>
        </pre>
      }
    >
      <LazyHighlighter {...props} />
    </Suspense>
  );
}
