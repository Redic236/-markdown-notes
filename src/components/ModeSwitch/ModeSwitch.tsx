import type { ViewMode } from '../../hooks/useViewMode';

interface Props {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

const MODES: Array<{ id: ViewMode; label: string; shortcut: string; icon: JSX.Element }> = [
  {
    id: 'edit',
    label: '编辑',
    shortcut: 'Ctrl+Shift+1',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487 18.549 2.799a2.1 2.1 0 1 1 2.97 2.97L9.165 18.125l-4.375 1.25 1.25-4.375L16.862 4.487Z" />
    ),
  },
  {
    id: 'split',
    label: '分栏',
    shortcut: 'Ctrl+Shift+2',
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 4.5v15m6-15v15m-10.875 0h15.75c.621 0 1.125-.504 1.125-1.125V5.625c0-.621-.504-1.125-1.125-1.125H4.125C3.504 4.5 3 5.004 3 5.625v12.75c0 .621.504 1.125 1.125 1.125Z" />
    ),
  },
  {
    id: 'read',
    label: '阅读',
    shortcut: 'Ctrl+Shift+3',
    icon: (
      <>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
      </>
    ),
  },
];

export function ModeSwitch({ mode, onChange }: Props) {
  return (
    <div
      className="inline-flex items-center gap-0.5 p-0.5 rounded-md"
      style={{ background: 'var(--bg-elevated)' }}
    >
      {MODES.map((m) => (
        <button
          key={m.id}
          onClick={() => onChange(m.id)}
          title={`${m.label} (${m.shortcut})`}
          className={`w-7 h-6 flex items-center justify-center rounded transition-colors ${
            mode === m.id
              ? 'bg-[var(--bg-surface)] text-[var(--accent)] shadow-sm'
              : 'text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            {m.icon}
          </svg>
        </button>
      ))}
    </div>
  );
}
