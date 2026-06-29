import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  seedEntries,
  sumMacros,
  type Entry,
  type Macros,
  type MealKey,
} from "@/lib/tracker-data";

type TrackerValue = {
  entries: Entry[];
  counted: Entry[];
  totals: Macros;
  removing: Set<string>;
  justAdded: string | null;
  target: MealKey;
  setTarget: (meal: MealKey) => void;
  addFood: (foodId: string) => void;
  removeEntry: (id: string) => void;
};

const TrackerContext = createContext<TrackerValue | null>(null);

/** Ids present in the seed, used to decide which diary rows animate in. */
export const SEED_IDS = new Set(seedEntries.map((e) => e.id));

export function TrackerProvider({ children }: { children: React.ReactNode }) {
  const [entries, setEntries] = useState<Entry[]>(seedEntries);
  const [target, setTarget] = useState<MealKey>("dinner");
  const [removing, setRemoving] = useState<Set<string>>(() => new Set());
  const [justAdded, setJustAdded] = useState<string | null>(null);

  const idRef = useRef(0);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const counted = useMemo(
    () => entries.filter((e) => !removing.has(e.id)),
    [entries, removing],
  );
  const totals = useMemo(() => sumMacros(counted), [counted]);

  const addFood = useCallback(
    (foodId: string) => {
      setEntries((prev) => {
        const existing = prev.find(
          (e) => e.foodId === foodId && e.meal === target,
        );
        if (existing) {
          return prev.map((e) =>
            e.id === existing.id ? { ...e, servings: e.servings + 1 } : e,
          );
        }
        idRef.current += 1;
        return [
          ...prev,
          { id: `new-${idRef.current}`, foodId, meal: target, servings: 1 },
        ];
      });
      setJustAdded(foodId);
      if (addedTimer.current) clearTimeout(addedTimer.current);
      addedTimer.current = setTimeout(() => setJustAdded(null), 850);
    },
    [target],
  );

  const removeEntry = useCallback((id: string) => {
    setRemoving((prev) => new Set(prev).add(id));
    setTimeout(() => {
      setEntries((prev) => prev.filter((e) => e.id !== id));
      setRemoving((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }, 220);
  }, []);

  const value = useMemo<TrackerValue>(
    () => ({
      entries,
      counted,
      totals,
      removing,
      justAdded,
      target,
      setTarget,
      addFood,
      removeEntry,
    }),
    [entries, counted, totals, removing, justAdded, target, addFood, removeEntry],
  );

  return (
    <TrackerContext.Provider value={value}>{children}</TrackerContext.Provider>
  );
}

export function useTracker() {
  const ctx = useContext(TrackerContext);
  if (!ctx) throw new Error("useTracker must be used within a TrackerProvider");
  return ctx;
}
