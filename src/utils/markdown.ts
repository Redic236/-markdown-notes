export function extractTitle(content: string, fallback = '无标题笔记'): string {
  const firstLine = content.split('\n').find((line) => line.trim().length > 0);
  if (!firstLine) return fallback;
  return firstLine.replace(/^#+\s*/, '').slice(0, 60) || fallback;
}
