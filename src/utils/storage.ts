import type { Note } from '../types';

const STORAGE_KEY = 'markdown-notes:v1';

export function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Note[]) : [];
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
