import type { Note } from '../types';

const STORAGE_KEY = 'markdown-notes:v1';

function isValidNote(x: unknown): x is Note {
  if (typeof x !== 'object' || x === null) return false;
  const n = x as Record<string, unknown>;
  return (
    typeof n.id === 'string' &&
    n.id.length > 0 &&
    typeof n.title === 'string' &&
    typeof n.content === 'string' &&
    typeof n.createdAt === 'string' &&
    typeof n.updatedAt === 'string' &&
    (n.tags === undefined || (Array.isArray(n.tags) && n.tags.every((t) => typeof t === 'string'))) &&
    (n.pinned === undefined || typeof n.pinned === 'boolean')
  );
}

export function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      console.warn('[storage] 数据非数组，重置为空');
      return [];
    }
    // 只保留通过 schema 校验的条目，畸形数据被静默丢弃（不崩溃）
    const valid = parsed.filter(isValidNote).map((n) => ({
      ...n,
      tags: Array.isArray(n.tags) ? n.tags : [],
      pinned: typeof n.pinned === 'boolean' ? n.pinned : false,
    }));
    if (valid.length !== parsed.length) {
      console.warn(`[storage] 丢弃了 ${parsed.length - valid.length} 条畸形笔记`);
    }
    return valid;
  } catch (err) {
    console.error('[storage] 读取笔记失败', err);
    return [];
  }
}

export function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (err) {
    console.error('[storage] 保存笔记失败，可能已达 LocalStorage 上限', err);
    throw err;
  }
}
