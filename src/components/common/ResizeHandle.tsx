import { useCallback, useEffect, useRef } from 'react';

interface Props {
  onDrag: (deltaPx: number) => void;
}

export function ResizeHandle({ onDrag }: Props) {
  const startX = useRef<number | null>(null);
  const onDragRef = useRef(onDrag);
  onDragRef.current = onDrag;

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (startX.current === null) return;
    const delta = e.clientX - startX.current;
    startX.current = e.clientX;
    onDragRef.current(delta);
  }, []);

  const handleMouseUp = useCallback(() => {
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
      className="group relative w-1.5 shrink-0 cursor-col-resize transition-colors"
    >
      {/* 可视化边界线 */}
      <div
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px group-hover:w-1 group-hover:bg-[var(--accent)] transition-all"
        style={{ background: 'var(--border)' }}
      />
      {/* 扩大可点击热区（两侧各外扩 4px） */}
      <div className="absolute inset-y-0 -left-1 -right-1 z-10" />
    </div>
  );
}
