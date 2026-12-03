import type { DonorsDesign, HomeDesign, SponsorsDesign } from "@/types/portal";
import type { ScheduleDesign } from "@/types/program";

export interface DesignOption<Id extends string> {
  id: Id;
  /** Short letter used on badges: "A", "B", "C". */
  letter: string;
  name: string;
  description: string;
}

/** The three Home directions presented to management. */
export const homeDesignOptions: DesignOption<HomeDesign>[] = [
  {
    id: "summit",
    letter: "A",
    name: "Summit",
    description:
      "Open scroll of lit-edge cards in Program, In Person and Community sections.",
  },
  {
    id: "briefing",
    letter: "B",
    name: "Briefing",
    description:
      "Compact: destinations as row cards behind Program / In Person / Community tabs.",
  },
  {
    id: "mosaic",
    letter: "C",
    name: "Mosaic",
    description:
      "Bento wall — tiles sized by importance, with credit, case and floorplan status.",
  },
];

/** The three My Schedule directions, built from the meeting website's schedule. */
export const scheduleDesignOptions: DesignOption<ScheduleDesign>[] = [
  {
    id: "agenda",
    letter: "A",
    name: "Agenda",
    description:
      "Every course as a lit-edge card under its day and time slot, with actions inline.",
  },
  {
    id: "timeline",
    letter: "B",
    name: "Timeline",
    description:
      "One day on a time rail; compact cards expand for faculty, codes and actions.",
  },
  {
    id: "worklist",
    letter: "C",
    name: "Worklist",
    description:
      "Dense, PACS-style worklist with mono columns — the fastest scan of the program.",
  },
];

export const sponsorsDesignOptions: DesignOption<SponsorsDesign>[] = [
  {
    id: "gallery",
    letter: "A",
    name: "Gallery",
    description:
      "Two-column wall of lit-edge sponsor tiles with brand monograms.",
  },
  {
    id: "directory",
    letter: "B",
    name: "Directory",
    description:
      "One refined A–Z list with gold index letters, like a printed program.",
  },
];

export const donorsDesignOptions: DesignOption<DonorsDesign>[] = [
  {
    id: "wall",
    letter: "A",
    name: "Wall of Honor",
    description:
      "The Röntgen medal above tribute cards that open to the full words.",
  },
  {
    id: "editorial",
    letter: "B",
    name: "Editorial",
    description:
      "Magazine-style tributes: a large pull quote, the full text, a signed rule.",
  },
];
