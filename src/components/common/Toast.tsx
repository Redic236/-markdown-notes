import { useEffect, useState } from 'react';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'error' | 'info';
  action?: {
    label: string;
    onClick: () => void;
  };
  durationMs: number;
}

let nextId = 0;
const listeners = new Set<(msg: ToastMessage) => void>();
const dismissListeners = new Set<(id: number) => void>();

export function toast(text: string, type: ToastMessage['type'] = 'success'): void {
  emit({ id: nextId++, text, type, durationMs: 2500 });
}

export function toastWithAction(
  text: string,
  actionLabel: string,
  onAction: () => void,
  durationMs = 5000,
): void {
  emit({
    id: nextId++,
    text,
    type: 'info',
    action: { label: actionLabel, onClick: onAction },
    durationMs,
  });
}

function emit(msg: ToastMessage) {
  listeners.forEach((fn) => fn(msg));
}

export function ToastContainer() {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const onAdd = (msg: ToastMessage) => {
      setMessages((prev) => [...prev, msg]);
      setTimeout(() => {
        setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      }, msg.durationMs);
    };
    const onDismiss = (id: number) => {
      setMessages((prev) => prev.filter((m) => m.id !== id));
    };
    listeners.add(onAdd);
    dismissListeners.add(onDismiss);
    return () => {
      listeners.delete(onAdd);
      dismissListeners.delete(onDismiss);
    };
  }, []);

  if (messages.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {messages.map((m) => (
        <div
          key={m.id}
          className="px-4 py-2 rounded-lg text-[11px] font-medium shadow-lg flex items-center gap-3"
          style={{
            background:
              m.type === 'success'
                ? 'var(--success)'
                : m.type === 'error'
                ? 'var(--danger)'
                : 'var(--bg-elevated)',
            color:
              m.type === 'info' ? 'var(--text-primary)' : 'white',
            border:
              m.type === 'info' ? '1px solid var(--border-strong)' : 'none',
          }}
        >
          <span>{m.text}</span>
          {m.action && (
            <button
              onClick={() => {
                m.action!.onClick();
                dismissListeners.forEach((fn) => fn(m.id));
              }}
              className="text-[11px] font-semibold underline underline-offset-2 hover:opacity-80"
              style={{ color: 'var(--accent)' }}
            >
              {m.action.label}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
