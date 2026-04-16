type TextArea = HTMLTextAreaElement;

export function handleEditorKeyDown(
  e: React.KeyboardEvent<TextArea>,
  onContentChange: (value: string) => void,
): void {
  const ta = e.currentTarget;
  const { selectionStart: start, selectionEnd: end, value } = ta;
  const mod = e.ctrlKey || e.metaKey;

  // Tab → 插入 2 空格
  if (e.key === 'Tab') {
    e.preventDefault();
    const indent = '  ';
    const next = value.slice(0, start) + indent + value.slice(end);
    applyChange(ta, next, start + indent.length, onContentChange);
    return;
  }

  // Ctrl+B → 加粗
  if (mod && e.key === 'b') {
    e.preventDefault();
    wrapSelection(ta, '**', '**', onContentChange);
    return;
  }

  // Ctrl+I → 斜体
  if (mod && e.key === 'i') {
    e.preventDefault();
    wrapSelection(ta, '_', '_', onContentChange);
    return;
  }

  // Ctrl+K → 链接
  if (mod && e.key === 'k') {
    e.preventDefault();
    const selected = value.slice(start, end);
    const replacement = selected ? `[${selected}](url)` : '[链接文本](url)';
    const next = value.slice(0, start) + replacement + value.slice(end);
    const cursorPos = start + replacement.indexOf('url');
    applyChange(ta, next, cursorPos, onContentChange);
    return;
  }

  // Ctrl+Shift+K → 代码块
  if (mod && e.shiftKey && e.key === 'K') {
    e.preventDefault();
    wrapSelection(ta, '```\n', '\n```', onContentChange);
    return;
  }
}

function wrapSelection(
  ta: TextArea,
  before: string,
  after: string,
  onContentChange: (value: string) => void,
): void {
  const { selectionStart: start, selectionEnd: end, value } = ta;
  const selected = value.slice(start, end) || '文本';
  const next = value.slice(0, start) + before + selected + after + value.slice(end);
  const cursorPos = start + before.length;
  const cursorEnd = cursorPos + selected.length;
  applyChangeRange(ta, next, cursorPos, cursorEnd, onContentChange);
}

function applyChange(
  ta: TextArea,
  newValue: string,
  cursorPos: number,
  onContentChange: (value: string) => void,
): void {
  applyChangeRange(ta, newValue, cursorPos, cursorPos, onContentChange);
}

function applyChangeRange(
  ta: TextArea,
  newValue: string,
  start: number,
  end: number,
  onContentChange: (value: string) => void,
): void {
  onContentChange(newValue);
  // 在下一帧恢复光标位置
  requestAnimationFrame(() => {
    ta.selectionStart = start;
    ta.selectionEnd = end;
  });
}
