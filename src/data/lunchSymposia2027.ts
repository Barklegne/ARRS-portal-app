import type { LunchSymposium } from "@/types/program";

/**
 * Sponsored lunch symposia for ARRS 2027 — prototype content. Topics follow
 * the meeting website's format; presenters and sponsors are placeholders
 * until industry partners are confirmed.
 */
export const lunchSymposiaIntro = {
  eyebrow: "Sponsored · Lunch provided",
  title: "Lunch Symposia",
  body: "Industry-hosted educational lunches, open to all attendees while seats last.",
  cmeNote: "Sponsored presentations do not offer CME credit.",
};

const ballroomB = { room: "Mile High Ballroom B", level: "Ballroom Level" };

export const lunchSymposia: LunchSymposium[] = [
  {
    id: "ls-sun",
    dayId: "sun-2",
    weekday: "Sun",
    shortDate: "May 2",
    dayTitle: "Sunday, May 2",
    title: "The Radiologist’s Lens: HRCT in Interstitial Lung Disease",
    start: "12:00 PM",
    end: "1:00 PM",
    location: ballroomB,
    presenters: [
      {
        name: "Elena M. Varga, MD",
        role: "Division Director, Cardiothoracic Imaging",
        organization: "Front Range Health Network",
      },
    ],
    sponsor: "Northwind Therapeutics, Inc.",
  },
  {
    id: "ls-mon",
    dayId: "mon-3",
    weekday: "Mon",
    shortDate: "May 3",
    dayTitle: "Monday, May 3",
    title: "ARIA in Practice: MRI Monitoring for Anti-Amyloid Therapy",
    start: "12:00 PM",
    end: "1:00 PM",
    location: ballroomB,
    presenters: [
      {
        name: "Marcus T. Hale, MD",
        role: "Chief, Neuroradiology",
        organization: "Rocky Mountain Neuroscience Institute",
      },
      {
        name: "Priya Natarajan, MD, PhD",
        role: "Associate Professor of Radiology",
        organization: "University of Colorado",
      },
    ],
    sponsor: "Meridian Neuro, Inc.",
  },
  {
    id: "ls-tue",
    dayId: "tue-4",
    weekday: "Tue",
    shortDate: "May 4",
    dayTitle: "Tuesday, May 4",
    title: "Pulmonary Embolism Beyond the Filling Defect",
    start: "12:00 PM",
    end: "1:00 PM",
    location: ballroomB,
    presenters: [
      {
        name: "Daniel R. Okafor, MD",
        role: "Director, Emergency Radiology",
        organization: "Denver Metro Medical Center",
      },
    ],
    sponsor: "Altura Medical Systems",
  },
];
