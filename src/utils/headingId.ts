function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'heading';
}

/**
 * 从 Markdown 源码提取所有标题并生成不重复的 id。
 * 重复的 slug 会追加 -1、-2 后缀，与 GitHub/GitLab 行为一致。
 */
export interface HeadingInfo {
  level: number;
  text: string;
  id: string;
}

export function extractHeadings(md: string): HeadingInfo[] {
  const lines = md.split('\n');
  const headings: HeadingInfo[] = [];
  const seen = new Map<string, number>();
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trimStart().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{1,6})\s+(.+)/.exec(line);
    if (!match) continue;

    const text = match[2].trim();
    const base = slugify(text);
    const count = seen.get(base) ?? 0;
    const id = count === 0 ? base : `${base}-${count}`;
    seen.set(base, count + 1);

    headings.push({ level: match[1].length, text, id });
  }
  return headings;
}

/**
 * 基于已提取的标题表格，为 ReactMarkdown 的 h 组件按出现顺序分配 id。
 * 返回一个一次性消费的迭代器取 id 的函数。
 */
export function createHeadingIdResolver(md: string): (text: string) => string {
  const ids = extractHeadings(md).map((h) => ({ text: h.text, id: h.id, used: false }));
  return (text: string) => {
    const match = ids.find((x) => !x.used && x.text === text.trim());
    if (match) {
      match.used = true;
      return match.id;
    }
    return slugify(text);
  };
}
