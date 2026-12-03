import type {
  CourseFormat,
  ProgramContent,
  ProgramLocation,
  ProgramSession,
  SessionAction,
} from "@/types/program";

/**
 * Prototype program for ARRS 2027 in Denver, shaped like the meeting
 * website's schedule feed so the real one can replace it without touching
 * the views. Faculty and titles are illustrative.
 */

const rooms = {
  r201: { room: "Room 201", level: "Level Two" },
  r203: { room: "Room 203", level: "Level Two" },
  r205: { room: "Room 205", level: "Level Two" },
  r210: { room: "Room 210", level: "Level Two" },
  r301: { room: "Room 301", level: "Level Three" },
  r302: { room: "Room 302", level: "Level Three" },
  ballroom: { room: "Mile High Ballroom", level: "Ballroom Level" },
  overlook: { room: "Lobby Overlook", level: "Level Three" },
} satisfies Record<string, ProgramLocation>;

const COURSE_ACTIONS: SessionAction[] = ["on-demand", "claim-credit", "ebook"];
const SESSION_ACTIONS: SessionAction[] = ["on-demand", "claim-credit"];

/** Builds a course or session, filling in the defaults its format implies. */
function session(
  item: Omit<ProgramSession, "actions" | "saved"> & {
    actions?: SessionAction[];
    saved?: boolean;
  },
): ProgramSession {
  const defaults: Record<CourseFormat, SessionAction[]> = {
    "Categorical Course": COURSE_ACTIONS,
    "Instructional Course": COURSE_ACTIONS,
    "Featured Session": SESSION_ACTIONS,
    "Scientific Session": SESSION_ACTIONS,
    Event: [],
  };
  return { saved: false, actions: defaults[item.format], ...item };
}

export const program2027: ProgramContent = {
  timezone: "MT",
  timezoneNote: "Live sessions are broadcast in Mountain Time.",
  scheduleHint:
    "Select sessions in the Full Schedule to add them to My Schedule.",
  sessionsHint: "Tick a session to add it to My Schedule.",
  feedback: {
    message: "Your feedback helps us better serve our members.",
    linkLabel: "Rate speakers",
  },
  disclosuresUrl: "https://arrs.org",

  days: [
    {
      id: "sun-2",
      weekday: "Sun",
      shortDate: "May 2",
      title: "Sunday, May 2, 2027",
      sessions: [
        session({
          id: "ai-01",
          format: "Categorical Course",
          code: "AI_01",
          title: "Clinical AI in Radiology: Getting to Know AI",
          start: "10:00 AM",
          end: "12:00 PM",
          faculty: ["T. Cook", "H. Ko", "L. Moy", "S. Wu"],
          subspecialties: ["AI", "HP"],
          credits: 2,
          location: rooms.r301,
          saved: true,
        }),
        session({
          id: "er-01",
          format: "Instructional Course",
          code: "ER_01",
          title: "The Overnight Read: High-Yield Emergency CT",
          start: "10:30 AM",
          end: "12:00 PM",
          faculty: ["P. Raman", "D. Okafor"],
          subspecialties: ["ER", "NR"],
          credits: 1.5,
          location: rooms.r203,
        }),
        session({
          id: "ai-02",
          format: "Categorical Course",
          code: "AI_02",
          title: "Clinical AI in Radiology: AI Clinical Implementations",
          start: "1:00 PM",
          end: "3:00 PM",
          faculty: ["J. Rivera", "T. Cook", "M. Davis", "L. Moy"],
          subspecialties: ["AI", "HP"],
          credits: 2,
          location: rooms.r301,
          saved: true,
        }),
        session({
          id: "ai-03",
          format: "Categorical Course",
          code: "AI_03",
          title:
            "Clinical AI in Radiology: Going Beyond Images to Multimodality",
          start: "3:30 PM",
          end: "5:30 PM",
          faculty: ["H. Whitney", "C. Bluethgen", "L. Yu"],
          subspecialties: ["AI", "HP"],
          credits: 2,
          location: rooms.r301,
          saved: true,
        }),
        session({
          id: "welcome",
          format: "Event",
          title: "Welcome Reception",
          start: "6:00 PM",
          end: "7:30 PM",
          faculty: [],
          subspecialties: [],
          location: rooms.ballroom,
          saved: true,
        }),
      ],
    },
    {
      id: "mon-3",
      weekday: "Mon",
      shortDate: "May 3",
      title: "Monday, May 3, 2027",
      sessions: [
        session({
          id: "tai-chi",
          format: "Event",
          title: "Sunrise Tai Chi",
          start: "7:00 AM",
          end: "8:00 AM",
          faculty: [],
          subspecialties: [],
          location: rooms.overlook,
          saved: true,
        }),
        session({
          id: "ai-04",
          format: "Categorical Course",
          code: "AI_04",
          title:
            "Clinical AI in Radiology: Use Cases in Breast, Neuro, Abdominal, and Musculoskeletal Imaging",
          start: "7:30 AM",
          end: "9:30 AM",
          faculty: ["C. Lehman", "P. Kuriki", "Y. Ng", "A. Guermazi"],
          subspecialties: ["AI", "BR", "NR", "GI", "MK"],
          credits: 2,
          location: rooms.r301,
          saved: true,
        }),
        session({
          id: "plenary",
          format: "Featured Session",
          code: "FS_01",
          title: "Opening Plenary: Imaging the Next Decade",
          start: "10:00 AM",
          end: "11:00 AM",
          faculty: ["A. Whitfield"],
          subspecialties: ["HP"],
          credits: 1,
          location: rooms.ballroom,
          saved: true,
        }),
        session({
          id: "ch-01",
          format: "Instructional Course",
          code: "CH_01",
          title: "Interstitial Lung Disease: A Pattern-Based Approach",
          start: "11:30 AM",
          end: "1:00 PM",
          faculty: ["J. Chen", "M. Hobbs"],
          subspecialties: ["CH"],
          credits: 1.5,
          location: rooms.r205,
        }),
        session({
          id: "gi-sci",
          format: "Scientific Session",
          code: "SS_GI1",
          title: "Abdominal Imaging: Liver and Pancreas",
          start: "1:30 PM",
          end: "3:00 PM",
          faculty: ["S. Kim", "R. Patel", "E. Lindqvist"],
          subspecialties: ["GI"],
          credits: 1.5,
          location: rooms.r210,
          saved: true,
        }),
      ],
    },
    {
      id: "tue-4",
      weekday: "Tue",
      shortDate: "May 4",
      title: "Tuesday, May 4, 2027",
      sessions: [
        session({
          id: "nr-01",
          format: "Categorical Course",
          code: "NR_01",
          title: "Neuroradiology: Stroke Imaging From Door to Thrombectomy",
          start: "8:00 AM",
          end: "10:00 AM",
          faculty: ["K. Mendez", "B. Fischer", "O. Adeyemi"],
          subspecialties: ["NR", "ER"],
          credits: 2,
          location: rooms.r302,
          saved: true,
        }),
        session({
          id: "mk-01",
          format: "Instructional Course",
          code: "MK_01",
          title: "Sports Injuries of the Knee: MRI Essentials",
          start: "10:30 AM",
          end: "12:00 PM",
          faculty: ["A. Guermazi", "T. Novak"],
          subspecialties: ["MK"],
          credits: 1.5,
          location: rooms.r201,
        }),
        session({
          id: "key-case",
          format: "Event",
          title: "Key Case Challenge: Live Round",
          start: "12:15 PM",
          end: "1:00 PM",
          faculty: [],
          subspecialties: [],
          location: rooms.ballroom,
          saved: true,
        }),
        session({
          id: "br-01",
          format: "Instructional Course",
          code: "BR_01",
          title: "Contrast-Enhanced Mammography in Practice",
          start: "1:30 PM",
          end: "3:00 PM",
          faculty: ["C. Lehman", "N. Haddad"],
          subspecialties: ["BR"],
          credits: 1.5,
          location: rooms.r203,
          saved: true,
        }),
      ],
    },
    {
      id: "wed-5",
      weekday: "Wed",
      shortDate: "May 5",
      title: "Wednesday, May 5, 2027",
      sessions: [
        session({
          id: "pd-01",
          format: "Instructional Course",
          code: "PD_01",
          title: "Pediatric Emergencies Every Radiologist Should Know",
          start: "8:00 AM",
          end: "9:30 AM",
          faculty: ["L. Ortiz", "G. Brennan"],
          subspecialties: ["PD", "ER"],
          credits: 1.5,
          location: rooms.r205,
        }),
        session({
          id: "ca-01",
          format: "Featured Session",
          code: "FS_02",
          title: "Cardiac CT: Plaque, Perfusion, and Beyond",
          start: "10:00 AM",
          end: "11:30 AM",
          faculty: ["M. Davis", "F. Rossi"],
          subspecialties: ["CA"],
          credits: 1.5,
          location: rooms.ballroom,
          saved: true,
        }),
        session({
          id: "hp-01",
          format: "Scientific Session",
          code: "SS_HP1",
          title: "Health Policy: Value, Access, and Workforce",
          start: "12:00 PM",
          end: "1:00 PM",
          faculty: ["R. Iyer", "J. Walsh"],
          subspecialties: ["HP"],
          credits: 1,
          location: rooms.r210,
        }),
      ],
    },
  ],

  courseKey: [
    {
      code: "Categorical Course",
      label: "Multi-part, in-depth courses on one subspecialty theme.",
    },
    {
      code: "Instructional Course",
      label: "Focused, case-based teaching sessions.",
    },
    { code: "Featured Session", label: "Plenaries and invited lectures." },
    { code: "Scientific Session", label: "Peer-reviewed oral presentations." },
    {
      code: "Event",
      label: "Receptions, wellness, and live challenges — no CME.",
    },
  ],

  subspecialtyKey: [
    { code: "AI", label: "Artificial Intelligence" },
    { code: "BR", label: "Breast Imaging" },
    { code: "CA", label: "Cardiac Imaging" },
    { code: "CH", label: "Chest Imaging" },
    { code: "ER", label: "Emergency Radiology" },
    { code: "GI", label: "Gastrointestinal Imaging" },
    { code: "HP", label: "Health Policy & Practice" },
    { code: "MK", label: "Musculoskeletal Imaging" },
    { code: "NR", label: "Neuroradiology" },
    { code: "PD", label: "Pediatric Radiology" },
  ],
};
