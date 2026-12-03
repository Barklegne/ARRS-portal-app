import { useMemo, useState } from "react";

import type {
  ProgramContent,
  ProgramDay,
  ProgramSession,
} from "@/types/program";

import { useSavedSessions } from "./SavedSessions";

export type ScheduleScope = "mine" | "full";
/** A day id, or every day at once. */
export type DayFilter = "all" | string;

export interface ScheduleFilters {
  /** Subspecialty code, e.g. "NR". */
  subspecialty: string | null;
  faculty: string | null;
}

export interface TimeSlot {
  key: string;
  start: string;
  end: string;
  sessions: ProgramSession[];
}

export interface DayGroup {
  day: ProgramDay;
  slots: TimeSlot[];
  sessionCount: number;
}

const NO_FILTERS: ScheduleFilters = { subspecialty: null, faculty: null };

/**
 * All of My Schedule's state, shared by the three designs so they differ only
 * in presentation: My Schedule vs Full Schedule, the day, the track and
 * faculty filters. Saved sessions come from `SavedSessionsProvider`, so the
 * My Schedule and Sessions tabs always agree.
 */
interface ScheduleOptions {
  /** Fixes the scope — the Sessions tab is always the Full Schedule. */
  lockedScope?: ScheduleScope;
}

export function useProgramSchedule(
  program: ProgramContent,
  { lockedScope }: ScheduleOptions = {},
) {
  const [chosenScope, setScope] = useState<ScheduleScope>("mine");
  const scope = lockedScope ?? chosenScope;
  const [dayFilter, setDayFilter] = useState<DayFilter>("all");
  const [filters, setFilters] = useState<ScheduleFilters>(NO_FILTERS);
  const { isSaved, toggleSaved } = useSavedSessions();

  const groups = useMemo<DayGroup[]>(() => {
    const matches = (session: ProgramSession) =>
      (scope === "full" || isSaved(session.id)) &&
      (!filters.subspecialty ||
        session.subspecialties.includes(filters.subspecialty)) &&
      (!filters.faculty || session.faculty.includes(filters.faculty));

    return program.days
      .filter((day) => dayFilter === "all" || day.id === dayFilter)
      .map((day) => {
        const slots: TimeSlot[] = [];
        for (const session of day.sessions.filter(matches)) {
          const key = `${day.id}-${session.start}-${session.end}`;
          const slot = slots.find((s) => s.key === key);
          if (slot) slot.sessions.push(session);
          else
            slots.push({
              key,
              start: session.start,
              end: session.end,
              sessions: [session],
            });
        }
        return {
          day,
          slots,
          sessionCount: slots.reduce(
            (sum, slot) => sum + slot.sessions.length,
            0,
          ),
        };
      });
  }, [dayFilter, filters, isSaved, program.days, scope]);

  const visible = groups.flatMap((g) =>
    g.slots.flatMap((slot) => slot.sessions),
  );
  const summary = {
    sessions: visible.length,
    credits: visible.reduce((sum, s) => sum + (s.credits ?? 0), 0),
  };

  // Filter choices come from the program itself, so they never go stale.
  const options = useMemo(() => {
    const all = program.days.flatMap((day) => day.sessions);
    const subspecialties = program.subspecialtyKey.filter((entry) =>
      all.some((s) => s.subspecialties.includes(entry.code)),
    );
    const faculty = [...new Set(all.flatMap((s) => s.faculty))].sort((a, b) =>
      a.split(" ").at(-1)!.localeCompare(b.split(" ").at(-1)!),
    );
    return { subspecialties, faculty };
  }, [program]);

  return {
    scope,
    setScope,
    scopeLocked: lockedScope !== undefined,
    dayFilter,
    setDayFilter,
    filters,
    setFilters,
    resetFilters: () => setFilters(NO_FILTERS),
    filtered: filters.subspecialty !== null || filters.faculty !== null,
    isSaved,
    toggleSaved,
    groups,
    summary,
    options,
  };
}

export type ProgramSchedule = ReturnType<typeof useProgramSchedule>;
