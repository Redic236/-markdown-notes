interface Props {
  onAction: (action: string) => void;
}

const TOOLS = [
  { action: 'bold', title: '加粗 (Ctrl+B)', icon: 'B', style: 'font-bold' },
  { action: 'italic', title: '斜体 (Ctrl+I)', icon: 'I', style: 'italic' },
  { action: 'link', title: '链接 (Ctrl+K)', icon: '🔗', style: 'text-xs' },
  { action: 'code', title: '代码块 (Ctrl+Shift+K)', icon: '</>', style: 'font-mono text-[10px]' },
  { action: 'h1', title: '标题 1', icon: 'H1', style: 'text-[10px] font-bold' },
  { action: 'h2', title: '标题 2', icon: 'H2', style: 'text-[10px] font-bold' },
  { action: 'ul', title: '无序列表', icon: '•≡', style: 'text-[10px]' },
  { action: 'quote', title: '引用', icon: '"', style: 'text-sm font-serif' },
];

export function Toolbar({ onAction }: Props) {
  return (
    <div
      className="flex items-center gap-0.5 px-2 py-1 border-b overflow-x-auto"
      style={{ borderColor: 'var(--border)' }}
    >
      {TOOLS.map((tool, i) => (
        <span key={tool.action} className="contents">
          {i === 4 && <div className="w-px h-4 mx-1" style={{ background: 'var(--border-strong)' }} />}
          <button
            onClick={() => onAction(tool.action)}
            title={tool.title}
            className={`w-7 h-7 flex items-center justify-center rounded text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors ${tool.style}`}
          >
            {tool.icon}
          </button>
        </span>
      ))}
    </div>
  );
}
