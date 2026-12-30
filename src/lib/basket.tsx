import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { itemBySlug } from "../data/shop";

export type Line = { slug: string; size: string; count: number };
type Basket = { lines: Line[]; count: number; ready: boolean; add: (slug: string, size: string, count: number) => void; set: (slug: string, size: string, count: number) => void; clear: () => void };

const KEY = "mbio-basket";
export const MAX_COUNT = 9;
const BasketContext = createContext<Basket | null>(null);

/** Reads the saved basket and drops anything the shop does not know. */
function load(): Line[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter((l): l is Line => itemBySlug(l?.slug)?.sizes.includes(l.size) === true && Number.isInteger(l.count) && l.count > 0 && l.count <= MAX_COUNT);
  } catch {
    return [];
  }
}

function withCount(lines: Line[], slug: string, size: string, next: (now: number) => number) {
  const now = lines.find((l) => l.slug === slug && l.size === size);
  const count = Math.min(MAX_COUNT, next(now?.count ?? 0));
  if (count < 1) return lines.filter((l) => l !== now);
  return now ? lines.map((l) => (l === now ? { ...l, count } : l)) : [...lines, { slug, size, count }];
}

/** The basket lives in the browser only. It is read after the page has started, so server and browser draw the same first view. */
export function BasketProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLines(load());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      // Storage can be switched off. The basket then lasts until the page is closed.
    }
  }, [lines, ready]);

  const add = useCallback((slug: string, size: string, count: number) => setLines((now) => withCount(now, slug, size, (n) => n + count)), []);
  const set = useCallback((slug: string, size: string, count: number) => setLines((now) => withCount(now, slug, size, () => count)), []);
  const clear = useCallback(() => setLines([]), []);
  const value = useMemo(() => ({ lines, ready, add, set, clear, count: lines.reduce((sum, l) => sum + l.count, 0) }), [lines, ready, add, set, clear]);
  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

export const useBasket = () => useContext(BasketContext)!;
