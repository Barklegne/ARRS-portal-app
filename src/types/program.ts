/**
 * The ARRS 2027 program as My Schedule presents it — the same model the
 * annual-meeting website's schedule is built on: days, time slots, and
 * courses or sessions with codes, faculty, subspecialty codes, CME credit,
 * a location, and the follow-up actions (On-Demand, Claim Credit, eBook).
 */

/** Which My Schedule direction is showing; reviewers switch from More. */
export type ScheduleDesign = "agenda" | "timeline" | "worklist";

/** Course formats, explained in the Course Key. */
export type CourseFormat =
  | "Categorical Course"
  | "Instructional Course"
  | "Featured Session"
  | "Scientific Session"
  | "Event";

/** Post-session actions offered on a program item. */
export type SessionAction = "on-demand" | "claim-credit" | "ebook";

export interface ProgramLocation {
  /** e.g. "Room 301" or "Mile High Ballroom". */
  room: string;
  /** e.g. "Level Three". */
  level: string;
}

export interface ProgramSession {
  id: string;
  format: CourseFormat;
  /** Course code, e.g. "AI_01"; absent on events. */
  code?: string;
  title: string;
  /** Pre-formatted, Mountain Time, e.g. "10:00 AM". */
  start: string;
  end: string;
  /** Faculty, as the program lists them, e.g. "T. Cook". */
  faculty: string[];
  /** Subspecialty codes, explained in the Subspecialties Key. */
  subspecialties: string[];
  /** CME credit; absent on events. */
  credits?: number;
  location: ProgramLocation;
  actions: SessionAction[];
  /** In My Schedule on first launch; toggling is local state. */
  saved: boolean;
}

export interface ProgramDay {
  id: string;
  /** e.g. "Sun". */
  weekday: string;
  /** e.g. "May 2". */
  shortDate: string;
  /** e.g. "Sunday, May 2, 2027". */
  title: string;
  /** Chronological. */
  sessions: ProgramSession[];
}

export interface ProgramKeyEntry {
  code: string;
  label: string;
}

export interface ProgramContent {
  /** "Live sessions are broadcast in Mountain Time…" */
  timezoneNote: string;
  /** Hint under the note on My Schedule, and on the Sessions tab. */
  scheduleHint: string;
  sessionsHint: string;
  /** Short timezone label for compact headers, e.g. "MT". */
  timezone: string;
  feedback: { message: string; linkLabel: string };
  days: ProgramDay[];
  courseKey: ProgramKeyEntry[];
  subspecialtyKey: ProgramKeyEntry[];
  disclosuresUrl: string;
}

/** A sponsored lunch symposium — industry-hosted, no CME. */
export interface LunchSymposium {
  id: string;
  /** Day pill fields, shared with the schedule's DayStrip. */
  dayId: string;
  weekday: string;
  shortDate: string;
  /** e.g. "Sunday, May 2". */
  dayTitle: string;
  title: string;
  start: string;
  end: string;
  location: ProgramLocation;
  presenters: { name: string; role: string; organization: string }[];
  sponsor: string;
}
