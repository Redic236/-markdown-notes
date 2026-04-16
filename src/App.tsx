import { useEffect, useRef, useState } from 'react';
import { Button } from './components/common/Button';
import { ResizeHandle } from './components/common/ResizeHandle';
import { Editor } from './components/Editor/Editor';
import { IconSidebar } from './components/IconSidebar/IconSidebar';
import { ModeSwitch } from './components/ModeSwitch/ModeSwitch';
import { NoteList } from './components/NoteList/NoteList';
import { Preview } from './components/Preview/Preview';
import { SearchBar } from './components/SearchBar/SearchBar';
import { ShortcutHelp } from './components/ShortcutHelp/ShortcutHelp';
import { TagBar } from './components/TagBar/TagBar';
import { useNotes } from './hooks/useNotes';
import { useTheme } from './hooks/useTheme';
import { usePanelLayout } from './hooks/usePanelLayout';
import { useViewMode } from './hooks/useViewMode';
import { exportAllAsJson } from './utils/export';

type MobileTab = 'notes' | 'editor' | 'preview';
type SidebarPanel = 'notes' | 'search';

export default function App() {
  const { createNote, state } = useNotes();
  const { toggleTheme } = useTheme();
  const {
    layout,
    setFileListWidth,
    commitFileListWidth,
    setEditorRatio,
    toggleFileList,
    toggleEditor,
    togglePreview,
  } = usePanelLayout();
  const [mobileTab, setMobileTab] = useState<MobileTab>('notes');
  const [sidebarPanel, setSidebarPanel] = useState<SidebarPanel>('notes');
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const { mode, setMode } = useViewMode({ layout, toggleEditor, togglePreview });

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key === 'n') { e.preventDefault(); createNote(); }
      if (mod && e.key === 'd') { e.preventDefault(); toggleTheme(); }
      if (mod && e.key === '\\') { e.preventDefault(); toggleFileList(); }
      if (mod && e.key === '/') { e.preventDefault(); setShortcutsOpen((v) => !v); }
      if (mod && e.shiftKey && e.key === 'E') { e.preventDefault(); toggleEditor(); }
      if (mod && e.shiftKey && e.key === 'P') { e.preventDefault(); togglePreview(); }
      if (mod && e.shiftKey && e.code === 'Digit1') { e.preventDefault(); setMode('edit'); }
      if (mod && e.shiftKey && e.code === 'Digit2') { e.preventDefault(); setMode('split'); }
      if (mod && e.shiftKey && e.code === 'Digit3') { e.preventDefault(); setMode('read'); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [createNote, toggleTheme, toggleFileList, toggleEditor, togglePreview, setMode]);

  const handleFileListDrag = (deltaPx: number) => {
    setFileListWidth(layout.fileListWidth + deltaPx);
  };

  const handleEditorDrag = (deltaPx: number) => {
    const mainWidth = mainRef.current?.offsetWidth ?? 0;
    if (mainWidth <= 0) return;
    setEditorRatio(layout.editorRatio + deltaPx / mainWidth);
  };

  return (
    <div className="h-screen flex" style={{ background: 'var(--bg-base)', color: 'var(--text-primary)' }}>
      {/* ── Icon sidebar (desktop) ── */}
      <IconSidebar
        activePanel={sidebarPanel}
        onPanelChange={(p) => {
          setSidebarPanel(p);
          if (layout.fileListCollapsed) toggleFileList();
        }}
        onCreateNote={createNote}
        onToggleTheme={toggleTheme}
        onShowShortcuts={() => setShortcutsOpen(true)}
      />

      {/* ── File panel (desktop) ── */}
      {!layout.fileListCollapsed && (
        <>
          <aside
            className="hidden md:flex flex-col shrink-0 overflow-hidden"
            style={{
              width: layout.fileListWidth,
              background: 'var(--bg-sidebar)',
            }}
          >
            <div className="flex items-center justify-between px-3 py-2 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-[11px] font-semibold text-[var(--text-secondary)] uppercase tracking-wide">
                {sidebarPanel === 'notes' ? '笔记' : '搜索'}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={toggleFileList}
                  title="折叠侧栏 (Ctrl+\)"
                  className="w-6 h-6 flex items-center justify-center rounded text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors"
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                  </svg>
                </button>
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
          <div className="hidden md:block">
            <ResizeHandle onDrag={handleFileListDrag} onDragEnd={commitFileListWidth} />
          </div>
        </>
      )}

      {/* ── Expand button when file panel collapsed ── */}
      {layout.fileListCollapsed && (
        <button
          onClick={toggleFileList}
          title="展开侧栏 (Ctrl+\)"
          className="hidden md:flex items-center justify-center w-5 h-full text-[var(--text-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--bg-hover)] transition-colors border-r"
          style={{ borderColor: 'var(--border)' }}
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      )}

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

      {/* ── Main area (desktop): top bar + Editor + Preview ── */}
      <div className="hidden md:flex flex-col flex-1 overflow-hidden">
        <div
          className="flex items-center justify-end gap-2 px-3 py-1.5 border-b shrink-0"
          style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)' }}
        >
          <ModeSwitch mode={mode} onChange={setMode} />
        </div>
      <div ref={mainRef} className="flex flex-1 overflow-hidden">
        {/* Expand button when editor collapsed */}
        {layout.editorCollapsed && (
          <button
            onClick={toggleEditor}
            title="展开编辑器 (Ctrl+Shift+E)"
            className="flex items-center justify-center w-5 h-full text-[var(--text-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--bg-hover)] transition-colors border-r"
            style={{ borderColor: 'var(--border)' }}
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        )}

        {/* Editor pane */}
        {!layout.editorCollapsed && (
          <section
            className="flex flex-col overflow-hidden"
            style={{
              flexBasis: layout.previewCollapsed ? '100%' : `${layout.editorRatio * 100}%`,
              background: 'var(--bg-surface)',
            }}
          >
            <div className="flex justify-end px-2 py-1 border-b" style={{ borderColor: 'var(--border)' }}>
              <button
                onClick={toggleEditor}
                disabled={layout.previewCollapsed}
                title={layout.previewCollapsed ? '预览已折叠时不能同时折叠编辑器' : '折叠编辑器 (Ctrl+Shift+E)'}
                className="w-6 h-6 flex items-center justify-center rounded text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <Editor />
            </div>
          </section>
        )}

        {/* Handle between editor and preview (only when both visible) */}
        {!layout.editorCollapsed && !layout.previewCollapsed && (
          <ResizeHandle onDrag={handleEditorDrag} />
        )}

        {/* Preview pane */}
        {!layout.previewCollapsed && (
          <section
            className="flex flex-col overflow-hidden"
            style={{
              flexBasis: layout.editorCollapsed ? '100%' : `${(1 - layout.editorRatio) * 100}%`,
              background: 'var(--bg-surface)',
            }}
          >
            <div className="flex justify-end px-2 py-1 border-b" style={{ borderColor: 'var(--border)' }}>
              <button
                onClick={togglePreview}
                disabled={layout.editorCollapsed}
                title={layout.editorCollapsed ? '编辑器已折叠时不能同时折叠预览' : '折叠预览 (Ctrl+Shift+P)'}
                className="w-6 h-6 flex items-center justify-center rounded text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors"
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                </svg>
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <Preview />
            </div>
          </section>
        )}

        {/* Expand button when preview collapsed */}
        {layout.previewCollapsed && (
          <button
            onClick={togglePreview}
            title="展开预览 (Ctrl+Shift+P)"
            className="flex items-center justify-center w-5 h-full text-[var(--text-tertiary)] hover:text-[var(--accent)] hover:bg-[var(--bg-hover)] transition-colors border-l"
            style={{ borderColor: 'var(--border)' }}
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>
        )}
        </div>
      </div>

      <ShortcutHelp open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  );
}
