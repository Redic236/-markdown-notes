import { useEffect, useState } from 'react';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'error';
}

let nextId = 0;
const listeners = new Set<(msg: ToastMessage) => void>();

export function toast(text: string, type: ToastMessage['type'] = 'success') {
  const msg: ToastMessage = { id: nextId++, text, type };
  listeners.forEach((fn) => fn(msg));
}

export function ToastContainer() {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const handler = (msg: ToastMessage) => {
      setMessages((prev) => [...prev, msg]);
      setTimeout(() => {
        setMessages((prev) => prev.filter((m) => m.id !== msg.id));
      }, 2500);
    };
    listeners.add(handler);
    return () => { listeners.delete(handler); };
  }, []);

  if (messages.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
      {messages.map((m) => (
        <div
          key={m.id}
          className="px-4 py-2 rounded-lg text-[11px] font-medium shadow-lg"
          style={{
            background: m.type === 'success' ? 'var(--success)' : 'var(--danger)',
            color: 'white',
          }}
        >
          {m.text}
        </div>
      ))}
    </div>
  );
}
