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

export async function exportAsPdf(previewElement: HTMLElement, title: string): Promise<void> {
  const html2canvas = (await import('html2canvas')).default;
  const { jsPDF } = await import('jspdf');

  const canvas = await html2canvas(previewElement, {
    scale: 2,
    useCORS: true,
    logging: false,
  });

  const imgWidth = 190; // A4 width minus margins
  const imgHeight = (canvas.height * imgWidth) / canvas.width;
  const pdf = new jsPDF('p', 'mm', 'a4');

  let remainingHeight = imgHeight;
  let position = 10;
  const pageHeight = 277; // A4 content height

  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 10, position, imgWidth, imgHeight);
  remainingHeight -= pageHeight;

  while (remainingHeight > 0) {
    position = -(imgHeight - remainingHeight) + 10;
    pdf.addPage();
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 10, position, imgWidth, imgHeight);
    remainingHeight -= pageHeight;
  }

  pdf.save(`${sanitizeFilename(title)}.pdf`);
}

function sanitizeFilename(name: string): string {
  return name.replace(/[<>:"/\\|?*]/g, '_').slice(0, 100) || 'untitled';
}
