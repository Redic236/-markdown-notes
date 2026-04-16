import { useCallback, useEffect, useRef } from 'react';

interface Props {
  onDrag: (deltaPx: number) => void;
  onDragEnd?: () => void;
}

export function ResizeHandle({ onDrag, onDragEnd }: Props) {
  const startX = useRef<number | null>(null);
  const onDragRef = useRef(onDrag);
  const onDragEndRef = useRef(onDragEnd);
  onDragRef.current = onDrag;
  onDragEndRef.current = onDragEnd;

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (startX.current === null) return;
    const delta = e.clientX - startX.current;
    startX.current = e.clientX;
    onDragRef.current(delta);
  }, []);

  const handleMouseUp = useCallback(() => {
    if (startX.current !== null) {
      onDragEndRef.current?.();
    }
    startX.current = null;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove]);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    startX.current = e.clientX;
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  useEffect(() => () => handleMouseUp(), [handleMouseUp]);

  return (
    <div
      onMouseDown={handleMouseDown}
      className="group relative w-0 shrink-0 cursor-col-resize z-20"
    >
      {/* 可视分隔线（1px，悬停时加粗到 3px 并变强调色） */}
      <div
        className="absolute inset-y-0 right-0 w-px group-hover:w-[3px] group-hover:bg-[var(--accent)] transition-all pointer-events-none"
        style={{ background: 'var(--border)' }}
      />
      {/* 扩大可拖拽热区：向两侧各外扩 6px（总 12px 抓取区） */}
      <div className="absolute inset-y-0 -left-1.5 -right-1.5" />
    </div>
  );
}
