import { useNotes } from '../../hooks/useNotes';
import { exportAsMarkdown } from '../../utils/export';
import { handleEditorKeyDown } from '../../utils/editorKeys';
import { TagInput } from './TagInput';

export function Editor() {
  const { currentNote, updateNote } = useNotes();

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
        value={currentNote.content}
        onChange={(e) => onContentChange(e.target.value)}
        onKeyDown={(e) => handleEditorKeyDown(e, onContentChange)}
        placeholder="开始编写 Markdown...&#10;&#10;快捷键：Tab 缩进 | Ctrl+B 加粗 | Ctrl+I 斜体 | Ctrl+K 链接"
        className="flex-1 w-full p-3 text-sm font-mono resize-none bg-transparent focus:outline-none"
        spellCheck={false}
      />
      <div className="flex justify-end px-3 py-1.5 border-t border-gray-200 dark:border-gray-700">
        <button
          onClick={() => exportAsMarkdown(currentNote)}
          className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          导出 .md
        </button>
      </div>
    </div>
  );
}
