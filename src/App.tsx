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
    <div className="h-screen flex flex-col" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      {/* ── Header ── */}
      <header
        className="flex items-center justify-between px-4 py-2.5 border-b"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-gradient-to-br from-[var(--accent)] to-purple-400 flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">M</span>
            </div>
            <h1 className="text-sm font-semibold tracking-tight">Markdown</h1>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" onClick={toggleTheme} title="切换主题 (Ctrl+D)">
            {theme === 'light' ? '🌙' : '☀️'}
          </Button>
          <Button
            variant="ghost"
            onClick={() => exportAllAsJson(state.notes)}
          >
            备份
          </Button>
          <Button onClick={createNote}>
            <svg className="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            新建
          </Button>
        </div>
      </header>

      {/* ── Mobile tabs ── */}
      <div
        className="md:hidden flex border-b"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
      >
        {(['notes', 'preview'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setMobileTab(tab)}
            className={`flex-1 py-2 text-xs font-medium transition-colors ${
              mobileTab === tab
                ? 'text-[var(--accent)] border-b-2 border-[var(--accent)]'
                : 'text-[var(--text-tertiary)]'
            }`}
          >
            {tab === 'notes' ? '笔记 / 编辑' : '预览'}
          </button>
        ))}
      </div>

      {/* ── Main content ── */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left: sidebar + editor */}
        <section
          className={`${
            mobileTab === 'notes' ? 'flex' : 'hidden'
          } md:flex w-full md:w-[420px] md:min-w-[320px] flex-col border-r`}
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
        >
          <div className="p-3 border-b" style={{ borderColor: 'var(--border)' }}>
            <SearchBar />
          </div>
          <TagBar />
          <div className="h-1/3 md:h-2/5 overflow-auto border-b" style={{ borderColor: 'var(--border)' }}>
            <NoteList />
          </div>
          <div className="flex-1 overflow-hidden">
            <Editor />
          </div>
        </section>

        {/* Right: preview */}
        <section
          className={`${
            mobileTab === 'preview' ? 'flex' : 'hidden'
          } md:flex flex-1 overflow-hidden`}
          style={{ background: 'var(--bg-surface)' }}
        >
          <Preview />
        </section>
      </div>
    </div>
  );
}
