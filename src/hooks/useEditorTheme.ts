import { useCallback, useState } from 'react';

export interface EditorTheme {
  id: string;
  label: string;
  bg: string;
  text: string;
  font: string;
}

const THEMES: EditorTheme[] = [
  { id: 'default', label: '默认', bg: 'bg-transparent', text: 'text-gray-900 dark:text-gray-200', font: 'font-mono' },
  { id: 'sepia', label: '护眼暖色', bg: 'bg-amber-50 dark:bg-amber-950', text: 'text-amber-900 dark:text-amber-100', font: 'font-serif' },
  { id: 'ocean', label: '深海蓝', bg: 'bg-slate-100 dark:bg-slate-900', text: 'text-slate-800 dark:text-slate-200', font: 'font-mono' },
  { id: 'forest', label: '森林绿', bg: 'bg-emerald-50 dark:bg-emerald-950', text: 'text-emerald-900 dark:text-emerald-100', font: 'font-sans' },
  { id: 'typewriter', label: '打字机', bg: 'bg-stone-100 dark:bg-stone-900', text: 'text-stone-800 dark:text-stone-200', font: 'font-mono' },
];

const STORAGE_KEY = 'markdown-notes:editor-theme';

export function useEditorTheme() {
  const [themeId, setThemeId] = useState<string>(() => {
    return localStorage.getItem(STORAGE_KEY) ?? 'default';
  });

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  const setEditorTheme = useCallback((id: string) => {
    setThemeId(id);
    localStorage.setItem(STORAGE_KEY, id);
  }, []);

  return { theme, themes: THEMES, setEditorTheme };
}
