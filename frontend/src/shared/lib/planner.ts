import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'park-plan-v1';
const EVENT_NAME = 'park-plan-change';

function read(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function persist(ids: string[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  window.dispatchEvent(new CustomEvent<string[]>(EVENT_NAME, { detail: ids }));
}

export function togglePlanItem(id: string): string[] {
  const current = read();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  persist(next);
  return next;
}

export function clearPlan() {
  persist([]);
}

export function usePlan() {
  const [ids, setIds] = useState<string[]>(read);

  useEffect(() => {
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<string[]>).detail;
      setIds(Array.isArray(detail) ? detail : read());
    };
    window.addEventListener(EVENT_NAME, onChange);
    window.addEventListener('storage', onChange);
    return () => {
      window.removeEventListener(EVENT_NAME, onChange);
      window.removeEventListener('storage', onChange);
    };
  }, []);

  const toggle = useCallback((id: string) => {
    togglePlanItem(id);
  }, []);

  return { ids, toggle, clear: clearPlan, count: ids.length };
}
