interface Props {
  activePanel: 'notes' | 'search';
  onPanelChange: (panel: 'notes' | 'search') => void;
  onCreateNote: () => void;
  onToggleTheme: () => void;
  onShowShortcuts: () => void;
}

export function IconSidebar({ activePanel, onPanelChange, onCreateNote, onToggleTheme, onShowShortcuts }: Props) {
  return (
    <div
      className="hidden md:flex flex-col items-center py-2 gap-1 w-11 shrink-0 border-r"
      style={{ background: 'var(--bg-sidebar)', borderColor: 'var(--border)' }}
    >
      <SidebarIcon
        active={activePanel === 'notes'}
        onClick={() => onPanelChange('notes')}
        title="笔记列表"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
      </SidebarIcon>

      <SidebarIcon
        active={activePanel === 'search'}
        onClick={() => onPanelChange('search')}
        title="搜索"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
      </SidebarIcon>

      <div className="flex-1" />

      <SidebarIcon onClick={onCreateNote} title="新建笔记 (Ctrl+N)">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </SidebarIcon>

      <SidebarIcon onClick={onShowShortcuts} title="快捷键 (Ctrl+/)">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
      </SidebarIcon>

      <SidebarIcon onClick={onToggleTheme} title="切换主题 (Ctrl+D)">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
      </SidebarIcon>
    </div>
  );
}

function SidebarIcon({
  children,
  active = false,
  onClick,
  title,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  title?: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={`w-8 h-8 flex items-center justify-center rounded-md transition-colors ${
        active
          ? 'bg-[var(--bg-active)] text-[var(--accent)]'
          : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]'
      }`}
    >
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        {children}
      </svg>
    </button>
  );
}
