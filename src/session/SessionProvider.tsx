import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

interface SessionValue {
  signedIn: boolean;
  /** UI-only: marks the attendee signed in. No credentials are checked or sent. */
  signIn: () => void;
  signOut: () => void;
}

const SessionContext = createContext<SessionValue | null>(null);

/**
 * The prototype's sign-in state. Sign In is UI-only for now — real ARRS
 * authentication belongs to the backend phase — so this simply gates the
 * tabs behind the sign-in screen for the life of the app session.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [signedIn, setSignedIn] = useState(false);
  const value = useMemo(
    () => ({
      signedIn,
      signIn: () => setSignedIn(true),
      signOut: () => setSignedIn(false),
    }),
    [signedIn],
  );
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const value = useContext(SessionContext);
  if (!value) throw new Error('useSession must be used inside SessionProvider');
  return value;
}
