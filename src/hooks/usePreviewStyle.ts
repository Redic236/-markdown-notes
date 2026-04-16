import { useCallback, useState } from 'react';

export interface PreviewStyle {
  id: string;
  label: string;
  prose: string;
}

const STYLES: PreviewStyle[] = [
  { id: 'github', label: 'GitHub', prose: 'prose prose-sm prose-slate dark:prose-invert' },
  { id: 'academic', label: '学术论文', prose: 'prose prose-base prose-stone dark:prose-invert prose-p:text-justify prose-p:leading-relaxed' },
  { id: 'compact', label: '紧凑', prose: 'prose prose-xs prose-zinc dark:prose-invert prose-p:leading-snug' },
  { id: 'readable', label: '易读大字', prose: 'prose prose-lg prose-neutral dark:prose-invert prose-p:leading-loose' },
  { id: 'colorful', label: '彩色', prose: 'prose prose-sm dark:prose-invert prose-headings:text-blue-700 dark:prose-headings:text-blue-400 prose-a:text-emerald-600 dark:prose-a:text-emerald-400 prose-strong:text-rose-600 dark:prose-strong:text-rose-400' },
];

const STORAGE_KEY = 'markdown-notes:preview-style';

export function usePreviewStyle() {
  const [styleId, setStyleId] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEY) ?? 'github';
  });

  const style = STYLES.find((s) => s.id === styleId) ?? STYLES[0];

  const setPreviewStyle = useCallback((id: string) => {
    setStyleId(id);
    localStorage.setItem(STORAGE_KEY, id);
  }, []);

  return { style, styles: STYLES, setPreviewStyle };
}
