import { useEffect } from 'react';

interface Shortcut {
  keys: string[];
  description: string;
}

interface Group {
  title: string;
  items: Shortcut[];
}

const SHORTCUTS: Group[] = [
  {
    title: '笔记操作',
    items: [
      { keys: ['Ctrl', 'N'], description: '新建笔记' },
      { keys: ['↑', '↓'], description: '在笔记列表中上下切换' },
      { keys: ['Delete'], description: '删除当前笔记（焦点不在输入框时）' },
    ],
  },
  {
    title: '视图 / 面板',
    items: [
      { keys: ['Ctrl', 'D'], description: '切换亮色/暗色主题' },
      { keys: ['Ctrl', '\\'], description: '折叠/展开笔记侧栏' },
      { keys: ['Ctrl', 'Shift', 'E'], description: '折叠/展开编辑器' },
      { keys: ['Ctrl', 'Shift', 'P'], description: '折叠/展开预览' },
      { keys: ['Ctrl', 'Shift', '1'], description: '切换到编辑模式' },
      { keys: ['Ctrl', 'Shift', '2'], description: '切换到分栏模式' },
      { keys: ['Ctrl', 'Shift', '3'], description: '切换到阅读模式' },
      { keys: ['Ctrl', '/'], description: '打开/关闭快捷键面板' },
    ],
  },
  {
    title: '编辑器（光标在编辑区时生效）',
    items: [
      { keys: ['Tab'], description: '插入 2 空格缩进' },
      { keys: ['Ctrl', 'B'], description: '加粗选中文字' },
      { keys: ['Ctrl', 'I'], description: '斜体选中文字' },
      { keys: ['Ctrl', 'K'], description: '插入链接' },
      { keys: ['Ctrl', 'Shift', 'K'], description: '插入代码块' },
    ],
  },
  {
    title: '图片 / 其他',
    items: [
      { keys: ['Ctrl', 'V'], description: '粘贴图片到光标位置（Base64 内嵌）' },
      { keys: ['拖拽'], description: '拖拽图片到编辑器插入' },
      { keys: ['鼠标拖拽'], description: '拖动分隔线调整面板宽度' },
    ],
  },
];

interface Props {
  open: boolean;
  onClose: () => void;
}

export function ShortcutHelp({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ background: 'rgba(0, 0, 0, 0.4)' }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[80vh] rounded-lg border shadow-2xl overflow-hidden flex flex-col"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
      >
        <div
          className="flex items-center justify-between px-5 py-3 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <h2 className="text-sm font-semibold text-[var(--text-primary)]">快捷键</h2>
          <button
            onClick={onClose}
            className="w-6 h-6 flex items-center justify-center rounded text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 overflow-auto px-5 py-4 space-y-5">
          {SHORTCUTS.map((group) => (
            <section key={group.title}>
              <h3 className="text-[10px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">
                {group.title}
              </h3>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item.description}
                    className="flex items-center justify-between gap-4 py-1 text-xs"
                  >
                    <span className="text-[var(--text-secondary)]">{item.description}</span>
                    <div className="flex gap-1 shrink-0">
                      {item.keys.map((k, i) => (
                        <kbd
                          key={i}
                          className="px-1.5 py-0.5 rounded border text-[10px] font-mono text-[var(--text-secondary)]"
                          style={{
                            background: 'var(--bg-elevated)',
                            borderColor: 'var(--border-strong)',
                          }}
                        >
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
