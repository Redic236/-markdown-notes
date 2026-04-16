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

function sanitizeFilename(name: string): string {
  return name.replace(/[<>:"/\\|?*]/g, '_').slice(0, 100) || 'untitled';
}
