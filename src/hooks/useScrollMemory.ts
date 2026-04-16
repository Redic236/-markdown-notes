import { useEffect, useRef } from 'react';

/**
 * 按 key 记住容器滚动位置。
 * - key 变化前：保存前一个 key 的 scrollTop
 * - key 变化后：恢复新 key 的 scrollTop（若存在）
 *
 * 使用 ref 而非 state 存储，避免滚动监听重渲染组件。
 */
export function useScrollMemory(
  ref: React.RefObject<HTMLElement>,
  key: string | null | undefined,
): void {
  const store = useRef<Map<string, number>>(new Map());
  const prevKey = useRef<string | null | undefined>(key);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // 1. 保存上一个 key 的滚动位置
    if (prevKey.current && prevKey.current !== key) {
      store.current.set(prevKey.current, el.scrollTop);
    }

    // 2. 恢复新 key 的滚动位置（在 paint 后执行，确保新内容已渲染）
    if (key) {
      const saved = store.current.get(key);
      // 用 rAF 而非同步赋值：等 React 完成 DOM 更新
      requestAnimationFrame(() => {
        if (ref.current && ref.current === el) {
          el.scrollTop = saved ?? 0;
        }
      });
    }

    prevKey.current = key;
  }, [key, ref]);
}
