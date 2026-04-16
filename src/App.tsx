import { useEffect, useState } from 'react';
import { Button } from './components/common/Button';
import { Editor } from './components/Editor/Editor';
import { NoteList } from './components/NoteList/NoteList';
import { Preview } from './components/Preview/Preview';
import { SearchBar } from './components/SearchBar/SearchBar';
import { TagBar } from './components/TagBar/TagBar';
import { useNotes } from './hooks/useNotes';
import { useTheme } from './hooks/useTheme';
import { exportAllAsJson } from './utils/export';

type MobileTab = 'notes' | 'preview';

export default function App() {
  const { createNote, state } = useNotes();
  const { theme, toggleTheme } = useTheme();
  const [mobileTab, setMobileTab] = useState<MobileTab>('notes');

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key === 'n') {
        e.preventDefault();
        createNote();
      }
      if (mod && e.key === 'd') {
        e.preventDefault();
        toggleTheme();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [createNote, toggleTheme]);

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900 dark:text-gray-200">
      <header className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <h1 className="text-base md:text-lg font-semibold">Markdown 笔记</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            title="切换主题 (Ctrl+D)"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          <button
            onClick={() => exportAllAsJson(state.notes)}
            className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
          >
            备份
          </button>
          <Button onClick={createNote}>+ 新建</Button>
        </div>
      </header>

      {/* 移动端 Tab 切换 */}
      <div className="md:hidden flex border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <button
          onClick={() => setMobileTab('notes')}
          className={`flex-1 py-2 text-sm font-medium ${
            mobileTab === 'notes'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          笔记 / 编辑
        </button>
        <button
          onClick={() => setMobileTab('preview')}
          className={`flex-1 py-2 text-sm font-medium ${
            mobileTab === 'preview'
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          预览
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* 左侧：列表 + 编辑器 */}
        <section
          className={`${
            mobileTab === 'notes' ? 'flex' : 'hidden'
          } md:flex w-full md:w-1/2 flex-col md:border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800`}
        >
          <div className="p-3 border-b border-gray-200 dark:border-gray-700">
            <SearchBar />
          </div>
          <TagBar />
          <div className="h-1/3 md:h-1/2 overflow-auto border-b border-gray-200 dark:border-gray-700">
            <NoteList />
          </div>
          <div className="flex-1 overflow-hidden">
            <Editor />
          </div>
        </section>

        {/* 右侧：预览 */}
        <section
          className={`${
            mobileTab === 'preview' ? 'flex' : 'hidden'
          } md:flex w-full md:w-1/2 bg-white dark:bg-gray-800 overflow-hidden`}
        >
          <Preview />
        </section>
      </div>
    </div>
  );
}
