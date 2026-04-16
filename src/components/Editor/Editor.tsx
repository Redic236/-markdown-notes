import { useEffect, useRef } from 'react';
import { useNotes } from '../../hooks/useNotes';
import { useEditorTheme } from '../../hooks/useEditorTheme';
import { useScrollMemory } from '../../hooks/useScrollMemory';
import { exportAsMarkdown, exportAsPdf } from '../../utils/export';
import { handleEditorKeyDown } from '../../utils/editorKeys';
import { extractImageFile, fileToBase64, buildImageMarkdown } from '../../utils/imageUpload';
import { toast } from '../common/Toast';
import { TagInput } from './TagInput';
import { Toolbar } from './Toolbar';

export function Editor() {
  const { currentNote, updateNote, saveStatus, focusTitleToken } = useNotes();
  const { theme, themes, setEditorTheme } = useEditorTheme();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const titleRef = useRef<HTMLInputElement>(null);

  useScrollMemory(textareaRef, currentNote?.id);

  // 新建笔记后自动聚焦并全选标题，便于立即输入
  useEffect(() => {
    if (focusTitleToken === 0) return;
    const input = titleRef.current;
    if (!input) return;
    input.focus();
    input.select();
  }, [focusTitleToken]);

  if (!currentNote) {
    return (
      <div className="h-full flex items-center justify-center text-xs text-[var(--text-tertiary)]">
        选择一条笔记开始编辑
      </div>
    );
  }

  const onContentChange = (content: string) => {
    updateNote(currentNote.id, { content });
  };

  const handleToolbarAction = (action: string) => {
    const ta = textareaRef.current;
    if (!ta) return;
    const { selectionStart: s, selectionEnd: e, value } = ta;
    const selected = value.slice(s, e);

    const wrappers: Record<string, [string, string]> = {
      bold: ['**', '**'],
      italic: ['_', '_'],
      code: ['```\n', '\n```'],
      quote: ['> ', ''],
    };

    const prefixes: Record<string, string> = {
      h1: '# ',
      h2: '## ',
      ul: '- ',
    };

    if (action === 'link') {
      const text = selected || '链接文本';
      const replacement = `[${text}](url)`;
      const next = value.slice(0, s) + replacement + value.slice(e);
      onContentChange(next);
      requestAnimationFrame(() => {
        const pos = s + replacement.indexOf('url');
        ta.selectionStart = pos;
        ta.selectionEnd = pos + 3;
        ta.focus();
      });
      return;
    }

    if (wrappers[action]) {
      const [before, after] = wrappers[action];
      const text = selected || '文本';
      const next = value.slice(0, s) + before + text + after + value.slice(e);
      onContentChange(next);
      requestAnimationFrame(() => {
        ta.selectionStart = s + before.length;
        ta.selectionEnd = s + before.length + text.length;
        ta.focus();
      });
      return;
    }

    if (prefixes[action]) {
      const lineStart = value.lastIndexOf('\n', s - 1) + 1;
      const prefix = prefixes[action];
      // 已有任意标题或列表前缀 → 先剥除，再应用新前缀（若与当前相同则视为切换关闭）
      const PREFIX_PATTERN = /^(#{1,6}\s+|-\s+|\*\s+|\d+\.\s+)/;
      const existingMatch = PREFIX_PATTERN.exec(value.slice(lineStart));
      const existingLen = existingMatch ? existingMatch[0].length : 0;
      const existingPrefix = existingMatch ? existingMatch[0] : '';

      const stripped = value.slice(0, lineStart) + value.slice(lineStart + existingLen);
      // 切换：点击当前已有相同前缀时直接移除
      const shouldToggleOff = existingPrefix === prefix;
      const insertion = shouldToggleOff ? '' : prefix;
      const next = stripped.slice(0, lineStart) + insertion + stripped.slice(lineStart);

      onContentChange(next);
      const delta = insertion.length - existingLen;
      requestAnimationFrame(() => {
        ta.selectionStart = Math.max(lineStart, s + delta);
        ta.selectionEnd = Math.max(lineStart, e + delta);
        ta.focus();
      });
    }
  };

  const insertImage = async (file: File) => {
    try {
      const dataUrl = await fileToBase64(file);
      const md = buildImageMarkdown(dataUrl, file.name.replace(/\.[^.]+$/, ''));
      const ta = textareaRef.current;
      if (!ta) return;
      const { selectionStart: start, value } = ta;
      const next = value.slice(0, start) + md + '\n' + value.slice(start);
      onContentChange(next);
    } catch (err) {
      toast(err instanceof Error ? err.message : '图片插入失败', 'error');
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const file = extractImageFile(e.clipboardData);
    if (file) {
      e.preventDefault();
      insertImage(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLTextAreaElement>) => {
    const file = extractImageFile(e.dataTransfer);
    if (file) {
      e.preventDefault();
      insertImage(file);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <input
        ref={titleRef}
        type="text"
        value={currentNote.title}
        onChange={(e) => updateNote(currentNote.id, { title: e.target.value })}
        placeholder="笔记标题"
        className="w-full px-3 py-2.5 text-sm font-semibold border-b bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-faint)] focus:outline-none"
        style={{ borderColor: 'var(--border)' }}
      />
      <TagInput
        tags={currentNote.tags}
        onChange={(tags) => updateNote(currentNote.id, { tags })}
      />
      <Toolbar onAction={handleToolbarAction} />
      <textarea
        ref={textareaRef}
        value={currentNote.content}
        onChange={(e) => onContentChange(e.target.value)}
        onKeyDown={(e) => handleEditorKeyDown(e, onContentChange)}
        onPaste={handlePaste}
        onDrop={handleDrop}
        placeholder="开始编写 Markdown..."
        className={`flex-1 w-full p-3 text-xs leading-relaxed resize-none focus:outline-none ${theme.bg} ${theme.text} ${theme.font}`}
        spellCheck={false}
      />
      <div
        className="flex items-center justify-between px-3 py-1 border-t"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-2">
          <select
            value={theme.id}
            onChange={(e) => setEditorTheme(e.target.value)}
            className="text-[10px] bg-transparent text-[var(--text-tertiary)] border rounded px-1.5 py-0.5 focus:outline-none"
            style={{ borderColor: 'var(--border)' }}
          >
            {themes.map((t) => (
              <option key={t.id} value={t.id}>{t.label}</option>
            ))}
          </select>
          <span className="text-[10px] text-[var(--text-faint)]">
            {currentNote.content.length} 字
          </span>
          <span
            className={`text-[10px] flex items-center gap-1 transition-opacity ${
              saveStatus === 'idle' ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              color:
                saveStatus === 'saved'
                  ? 'var(--success)'
                  : 'var(--text-faint)',
            }}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                saveStatus === 'saving' ? 'animate-pulse' : ''
              }`}
              style={{
                background:
                  saveStatus === 'saved'
                    ? 'var(--success)'
                    : 'var(--text-faint)',
              }}
            />
            {saveStatus === 'saving' ? '保存中…' : saveStatus === 'saved' ? '已保存' : ''}
          </span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportAsMarkdown(currentNote)}
            className="text-[10px] text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors"
          >
            .md
          </button>
          <button
            onClick={() => {
              const el = document.querySelector('.prose');
              if (el) exportAsPdf(el as HTMLElement, currentNote.title);
              else toast('请先在预览区打开笔记', 'error');
            }}
            className="text-[10px] text-[var(--text-tertiary)] hover:text-[var(--accent)] transition-colors"
          >
            PDF
          </button>
        </div>
      </div>
    </div>
  );
}
