import { useEffect, useState } from 'react';
import { Button } from './components/common/Button';
import { Editor } from './components/Editor/Editor';
import { IconSidebar } from './components/IconSidebar/IconSidebar';
import { NoteList } from './components/NoteList/NoteList';
import { Preview } from './components/Preview/Preview';
import { SearchBar } from './components/SearchBar/SearchBar';
import { TagBar } from './components/TagBar/TagBar';
import { useNotes } from './hooks/useNotes';
import { useTheme } from './hooks/useTheme';
import { exportAllAsJson } from './utils/export';

type MobileTab = 'notes' | 'editor' | 'preview';
type SidebarPanel = 'notes' | 'search';

export default function App() {
  const { createNote, state } = useNotes();
  const { toggleTheme } = useTheme();
  const [mobileTab, setMobileTab] = useState<MobileTab>('notes');
  const [sidebarPanel, setSidebarPanel] = useState<SidebarPanel>('notes');

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key === 'n') { e.preventDefault(); createNote(); }
      if (mod && e.key === 'd') { e.preventDefault(); toggleTheme(); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [createNote, toggleTheme]);

  return (
    <div className="h-screen flex" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      {/* ── Icon sidebar (desktop) ── */}
      <IconSidebar
        activePanel={sidebarPanel}
        onPanelChange={setSidebarPanel}
        onCreateNote={createNote}
        onToggleTheme={toggleTheme}
      />

      {/* ── File panel (desktop) ── */}
      <aside
        className="hidden md:flex flex-col w-56 shrink-0 border-r overflow-hidden"
        style={{ background: 'var(--bg-sidebar)', borderColor: 'var(--border)' }}
      >
        <div className="flex items-center justify-between px-3 py-2 border-b" style={{ borderColor: 'var(--border)' }}>
          <span className="text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wide">
            {sidebarPanel === 'notes' ? '笔记' : '搜索'}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => exportAllAsJson(state.notes)}
              title="备份全部笔记"
              className="w-6 h-6 flex items-center justify-center rounded text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
            </button>
            <button
              onClick={createNote}
              title="新建笔记 (Ctrl+N)"
              className="w-6 h-6 flex items-center justify-center rounded text-[var(--text-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--bg-hover)] transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
          </div>
        </div>

        {sidebarPanel === 'search' && (
          <div className="p-2 border-b" style={{ borderColor: 'var(--border)' }}>
            <SearchBar />
          </div>
        )}
        <TagBar />
        <div className="flex-1 overflow-auto">
          <NoteList />
        </div>
      </aside>

      {/* ── Mobile tabs ── */}
      <div className="md:hidden flex flex-col flex-1">
        <div className="flex border-b" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}>
          {(['notes', 'editor', 'preview'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setMobileTab(tab)}
              className={`flex-1 py-2 text-[11px] font-medium transition-colors ${
                mobileTab === tab
                  ? 'text-[var(--accent)] border-b-2 border-[var(--accent)]'
                  : 'text-[var(--text-tertiary)]'
              }`}
            >
              {{ notes: '笔记', editor: '编辑', preview: '预览' }[tab]}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-hidden">
          {mobileTab === 'notes' && (
            <div className="h-full flex flex-col" style={{ background: 'var(--bg-sidebar)' }}>
              <div className="p-2 border-b" style={{ borderColor: 'var(--border)' }}>
                <SearchBar />
              </div>
              <div className="flex items-center justify-between px-3 py-1.5">
                <Button onClick={createNote} variant="primary">+ 新建</Button>
              </div>
              <TagBar />
              <div className="flex-1 overflow-auto"><NoteList /></div>
            </div>
          )}
          {mobileTab === 'editor' && (
            <div className="h-full" style={{ background: 'var(--bg-surface)' }}>
              <Editor />
            </div>
          )}
          {mobileTab === 'preview' && (
            <div className="h-full" style={{ background: 'var(--bg-surface)' }}>
              <Preview />
            </div>
          )}
        </div>
      </div>

      {/* ── Main area (desktop): Editor + Preview ── */}
      <div className="hidden md:flex flex-1 overflow-hidden">
        {/* Editor pane */}
        <section
          className="w-1/2 flex flex-col border-r overflow-hidden"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
        >
          <Editor />
        </section>

        {/* Preview pane */}
        <section className="w-1/2 flex flex-col overflow-hidden" style={{ background: 'var(--bg-surface)' }}>
          <Preview />
        </section>
      </div>
    </div>
  );
}
