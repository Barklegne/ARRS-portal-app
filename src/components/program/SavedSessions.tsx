import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { program2027 } from "@/data/program2027";

interface SavedSessionsValue {
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
}

const SavedSessionsContext = createContext<SavedSessionsValue | null>(null);

const initiallySaved = () =>
  new Set(
    program2027.days.flatMap((day) =>
      day.sessions.filter((s) => s.saved).map((s) => s.id),
    ),
  );

/**
 * Which sessions are in My Schedule — shared by the My Schedule and Sessions
 * tabs, so ticking a session in either shows up in both. In-memory for the
 * prototype; in production it would sync with the attendee's account.
 */
export function SavedSessionsProvider({ children }: { children: ReactNode }) {
  const [savedIds, setSavedIds] = useState<ReadonlySet<string>>(initiallySaved);

  const toggleSaved = useCallback(
    (id: string) =>
      setSavedIds((current) => {
        const next = new Set(current);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      }),
    [],
  );

  const value = useMemo<SavedSessionsValue>(
    () => ({ isSaved: (id) => savedIds.has(id), toggleSaved }),
    [savedIds, toggleSaved],
  );

  return (
    <SavedSessionsContext.Provider value={value}>
      {children}
    </SavedSessionsContext.Provider>
  );
}

export function useSavedSessions(): SavedSessionsValue {
  const value = useContext(SavedSessionsContext);
  if (!value)
    throw new Error(
      "useSavedSessions must be used inside <SavedSessionsProvider>",
    );
  return value;
}
