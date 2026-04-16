import { useCallback, useState } from 'react';

export interface EditorTheme {
  id: string;
  label: string;
  bg: string;
  text: string;
  font: string;
}

const THEMES: EditorTheme[] = [
  { id: 'default', label: '默认', bg: 'bg-transparent', text: 'text-[var(--text-primary)]', font: 'font-mono' },
  { id: 'sepia', label: '护眼暖色', bg: 'bg-[#f5efe6] dark:bg-[#2a2520]', text: 'text-[#5c4b32] dark:text-[#d4c4a8]', font: 'font-serif' },
  { id: 'ocean', label: '深海蓝', bg: 'bg-[#f0f4f8] dark:bg-[#1a2030]', text: 'text-[#374151] dark:text-[#b0c4de]', font: 'font-mono' },
  { id: 'forest', label: '森林绿', bg: 'bg-[#f2f6f2] dark:bg-[#1a231a]', text: 'text-[#2d4a2d] dark:text-[#a8c8a8]', font: 'font-sans' },
  { id: 'typewriter', label: '打字机', bg: 'bg-[#f5f3f0] dark:bg-[#252320]', text: 'text-[#3d3b38] dark:text-[#c8c4be]', font: 'font-mono' },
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
