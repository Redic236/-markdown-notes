import { useRef } from 'react';
import { useNotes } from '../../hooks/useNotes';
import { useEditorTheme } from '../../hooks/useEditorTheme';
import { exportAsMarkdown, exportAsPdf } from '../../utils/export';
import { handleEditorKeyDown } from '../../utils/editorKeys';
import { extractImageFile, fileToBase64, buildImageMarkdown } from '../../utils/imageUpload';
import { toast } from '../common/Toast';
import { TagInput } from './TagInput';

export function Editor() {
  const { currentNote, updateNote } = useNotes();
  const { theme, themes, setEditorTheme } = useEditorTheme();
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  if (!currentNote) {
    return (
      <div className="h-full flex items-center justify-center text-sm text-gray-400">
        从左上角列表选择一条笔记，或点击 + 新建
      </div>
    );
  }

  const onContentChange = (content: string) => {
    updateNote(currentNote.id, { content });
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
        type="text"
        value={currentNote.title}
        onChange={(e) => updateNote(currentNote.id, { title: e.target.value })}
        placeholder="笔记标题"
        className="w-full px-3 py-2 text-base font-semibold border-b border-gray-200 dark:border-gray-700 bg-transparent focus:outline-none"
      />
      <TagInput
        tags={currentNote.tags}
        onChange={(tags) => updateNote(currentNote.id, { tags })}
      />
      <textarea
        ref={textareaRef}
        value={currentNote.content}
        onChange={(e) => onContentChange(e.target.value)}
        onKeyDown={(e) => handleEditorKeyDown(e, onContentChange)}
        onPaste={handlePaste}
        onDrop={handleDrop}
        placeholder="开始编写 Markdown...&#10;&#10;快捷键：Tab 缩进 | Ctrl+B 加粗 | Ctrl+I 斜体 | Ctrl+K 链接&#10;支持粘贴或拖拽图片"
        className={`flex-1 w-full p-3 text-sm resize-none focus:outline-none ${theme.bg} ${theme.text} ${theme.font}`}
        spellCheck={false}
      />
      <div className="flex items-center justify-between px-3 py-1.5 border-t border-gray-200 dark:border-gray-700">
        <select
          value={theme.id}
          onChange={(e) => setEditorTheme(e.target.value)}
          className="text-xs bg-transparent border border-gray-300 dark:border-gray-600 rounded px-1.5 py-0.5 focus:outline-none"
        >
          {themes.map((t) => (
            <option key={t.id} value={t.id}>{t.label}</option>
          ))}
        </select>
        <div className="flex gap-3">
          <button
            onClick={() => exportAsMarkdown(currentNote)}
            className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            导出 .md
          </button>
          <button
            onClick={() => {
              const el = document.querySelector('.prose');
              if (el) {
                exportAsPdf(el as HTMLElement, currentNote.title);
              } else {
                toast('请先在预览区打开笔记', 'error');
              }
            }}
            className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
          >
            导出 PDF
          </button>
        </div>
      </div>
    </div>
  );
}
