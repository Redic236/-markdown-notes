import type { Note } from '../types';

export function exportAsMarkdown(note: Note) {
  const blob = new Blob([note.content], { type: 'text/markdown;charset=utf-8' });
  downloadBlob(blob, `${sanitizeFilename(note.title)}.md`);
}

export function exportAllAsJson(notes: Note[]) {
  const blob = new Blob([JSON.stringify(notes, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  downloadBlob(blob, 'markdown-notes-backup.json');
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * 使用浏览器原生打印导出 PDF。
 * 相比 html2canvas 的优势：
 *   - 保留文字矢量，不是位图，体积小、可复制
 *   - 不受 CSS oklch() / CSS 变量等现代特性限制
 *   - 字体、颜色、代码高亮都能正确呈现
 */
export function exportAsPdf(previewElement: HTMLElement, title: string): void {
  const safeTitle = escapeHtml(title || '无标题笔记');
  const win = window.open('', '_blank', 'width=900,height=1000');
  if (!win) {
    alert('PDF 导出失败：请允许浏览器弹窗');
    return;
  }

  // 收集当前页面的样式，注入到打印窗口以保留主题配色
  const styles = Array.from(document.styleSheets)
    .map((sheet) => {
      try {
        return Array.from(sheet.cssRules).map((r) => r.cssText).join('\n');
      } catch {
        // 跨域样式表拿不到规则，忽略
        return '';
      }
    })
    .filter(Boolean)
    .join('\n');

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>${safeTitle}</title>
  <style>${styles}</style>
  <style>
    @page { size: A4; margin: 20mm; }
    body { background: white !important; color: black !important; }
    .pdf-body { max-width: 100%; padding: 0; }
  </style>
</head>
<body>
  <div class="pdf-body prose max-w-none">${previewElement.innerHTML}</div>
</body>
</html>`;

  // 使用 Blob URL 替代已弃用的 document.write
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  win.location.href = url;

  win.onload = () => {
    setTimeout(() => {
      win.focus();
      win.print();
      setTimeout(() => {
        win.close();
        URL.revokeObjectURL(url);
      }, 500);
    }, 200);
  };
}

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c] as string));
}

function sanitizeFilename(name: string): string {
  // Windows 保留名
  const RESERVED = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;
  const cleaned = name
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')
    .replace(/[. ]+$/, '') // 去除结尾的空格或点
    .slice(0, 100)
    .trim();
  if (!cleaned || RESERVED.test(cleaned)) return 'untitled';
  return cleaned;
}
