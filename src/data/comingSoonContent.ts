import type { ExploreAccent } from '@/types/meeting';

/**
 * Editorial content for destinations that are part of the full meeting
 * portal but outside this prototype phase. Each entry gives its placeholder
 * screen a real voice — what the destination is, what it will hold, and
 * when it arrives — instead of a generic apology.
 */

type ComingSoonIcon =
  | 'compass' | 'cpu' | 'calendar' | 'monitor' | 'users' | 'file-text'
  | 'help-circle' | 'coffee' | 'award' | 'briefcase' | 'heart' | 'mic'
  | 'book-open' | 'trending-up' | 'star' | 'shopping-bag' | 'tag' | 'package';

export interface ComingSoonEntry {
  icon: ComingSoonIcon;
  accent: ExploreAccent;
  title: string;
  description: string;
  /** "What to expect" rows. */
  highlights: { icon: ComingSoonIcon; label: string }[];
  /** Availability line, e.g. "Opens April 12 with the meeting." */
  note: string;
}

export const comingSoonFallback: ComingSoonEntry = {
  icon: 'compass',
  accent: 'blue',
  title: 'Coming soon',
  description:
    'This destination is part of the full ARRS 2026 meeting portal and is designed in a ' +
    'later phase of the prototype.',
  highlights: [
    { icon: 'star', label: 'Full meeting content and tools' },
    { icon: 'calendar', label: 'Synced with your schedule' },
  ],
  note: 'Opens with the meeting portal.',
};

export const comingSoonContent: Record<string, ComingSoonEntry> = {
  // Store product detail — call sites override title/description per product.
  'store-product': {
    icon: 'shopping-bag',
    accent: 'gold',
    title: 'ARRS Store',
    description:
      'Part of the official ARRS 2026 Pittsburgh collection, available at the meeting ' +
      'and online.',
    highlights: [
      { icon: 'tag', label: 'Sizes, colors, and availability' },
      { icon: 'package', label: 'On-site pickup at the ARRS Store' },
    ],
    note: 'Checkout opens with the full store experience.',
  },
  'featured-topic': {
    icon: 'cpu',
    accent: 'blue',
    title: 'The Future of AI in Radiology',
    description:
      'A curated hub for the meeting’s AI programming — every session, poster, and ' +
      'speaker on the topic, gathered in one place.',
    highlights: [
      { icon: 'calendar', label: '6 sessions across the scientific track' },
      { icon: 'mic', label: '14 speakers, from evidence to deployment' },
      { icon: 'monitor', label: 'Related online posters and abstracts' },
    ],
    note: 'Topic hubs open April 12 with the meeting.',
  },
  'explore-all': {
    icon: 'compass',
    accent: 'blue',
    title: 'All of ARRS 2026',
    description:
      'The complete meeting catalog — browse every destination, track, and content ' +
      'type from a single directory.',
    highlights: [
      { icon: 'calendar', label: '412 sessions across four days' },
      { icon: 'monitor', label: '1,860 online posters' },
      { icon: 'users', label: '380 presenting faculty' },
    ],
    note: 'The full directory opens with the meeting portal.',
  },
  'cat-sessions': {
    icon: 'calendar',
    accent: 'blue',
    title: 'Sessions',
    description:
      'The full ARRS 2026 program: search and filter 412 sessions by day, track, ' +
      'format, and CME credit — then send them straight to your schedule.',
    highlights: [
      { icon: 'star', label: 'Filter by track, format, and credit' },
      { icon: 'calendar', label: 'One-tap add to My Schedule' },
      { icon: 'mic', label: 'Live Q&A in supported rooms' },
    ],
    note: 'The session catalog opens April 12 with the meeting.',
  },
  'cat-posters': {
    icon: 'monitor',
    accent: 'teal',
    title: 'Online Posters',
    description:
      '1,860 peer-reviewed posters, browsable by subspecialty with full imaging, ' +
      'author Q&A threads, and citation export.',
    highlights: [
      { icon: 'book-open', label: 'Full-resolution figures and imaging' },
      { icon: 'users', label: 'Direct author Q&A' },
      { icon: 'star', label: 'Save collections for later reading' },
    ],
    note: 'Posters publish April 12 and remain available on demand.',
  },
  'cat-speakers': {
    icon: 'users',
    accent: 'violet',
    title: 'Speakers',
    description:
      'The complete faculty directory — 380 presenters with profiles, session ' +
      'listings, and disclosures, searchable by name and subspecialty.',
    highlights: [
      { icon: 'mic', label: 'Profiles for all 380 presenters' },
      { icon: 'calendar', label: 'Every session each faculty member gives' },
      { icon: 'star', label: 'Follow speakers for reminders' },
    ],
    note: 'Meanwhile, tap any speaker in Explore for their profile.',
  },
  'cat-abstracts': {
    icon: 'file-text',
    accent: 'gold',
    title: 'Abstracts',
    description:
      'The meeting’s scientific record: every accepted abstract with structured ' +
      'findings, presentation times, and links to the full posters.',
    highlights: [
      { icon: 'book-open', label: 'Structured, searchable findings' },
      { icon: 'calendar', label: 'Linked presentation times' },
      { icon: 'star', label: 'Citation-ready export' },
    ],
    note: 'Abstracts publish with the final program.',
  },
  challenge: {
    icon: 'help-circle',
    accent: 'gold',
    title: 'Key Case Challenge',
    description:
      'A new diagnostic case every meeting day. Read the imaging, commit to a ' +
      'diagnosis, and see how you rank against attendees worldwide.',
    highlights: [
      { icon: 'star', label: 'One curated case per meeting day' },
      { icon: 'trending-up', label: 'Live attendee leaderboard' },
      { icon: 'award', label: 'Expert walkthrough after each reveal' },
    ],
    note: 'The first case unlocks April 12 at 7:00 AM.',
  },
  recommendations: {
    icon: 'star',
    accent: 'blue',
    title: 'Recommendations',
    description:
      'Your full recommendation feed — sessions, posters, and speakers matched to ' +
      'your schedule, saved items, and subspecialty.',
    highlights: [
      { icon: 'calendar', label: 'Picks that fit your open time slots' },
      { icon: 'star', label: 'Tuned by what you save and attend' },
      { icon: 'monitor', label: 'Related posters after each session' },
    ],
    note: 'Recommendations sharpen as the meeting begins.',
  },
  trending: {
    icon: 'trending-up',
    accent: 'teal',
    title: 'Trending Research',
    description:
      'The complete most-viewed ranking across posters and abstracts, updated ' +
      'through the meeting as attendees read.',
    highlights: [
      { icon: 'monitor', label: 'Live most-viewed rankings' },
      { icon: 'book-open', label: 'Full posters behind every entry' },
      { icon: 'star', label: 'Save anything to read later' },
    ],
    note: 'Rankings go live April 12 with the meeting.',
  },
  'speakers-all': {
    icon: 'mic',
    accent: 'violet',
    title: 'All Speakers',
    description:
      'The complete faculty directory — 380 presenters with profiles, session ' +
      'listings, and disclosures, searchable by name and subspecialty.',
    highlights: [
      { icon: 'users', label: 'Profiles for all 380 presenters' },
      { icon: 'calendar', label: 'Every session each faculty member gives' },
      { icon: 'star', label: 'Follow speakers for reminders' },
    ],
    note: 'Meanwhile, tap any speaker in Explore for their profile.',
  },
  'more-quad': {
    icon: 'users',
    accent: 'blue',
    title: 'Connection Quad',
    description:
      'The meeting’s community space — meet-ups by subspecialty, first-time attendee ' +
      'programming, and the exhibitor floor social calendar.',
    highlights: [
      { icon: 'users', label: 'Subspecialty meet-ups every day' },
      { icon: 'coffee', label: 'Morning coffee connections' },
      { icon: 'star', label: 'First-time attendee track' },
    ],
    note: 'The Quad schedule publishes the week before the meeting.',
  },
  'more-symposia': {
    icon: 'coffee',
    accent: 'gold',
    title: 'Lunch Symposia',
    description:
      'Industry-supported midday programming — reserve a seat, preview the menu of ' +
      'topics, and claim attendance from one place.',
    highlights: [
      { icon: 'calendar', label: 'Daily 12:00 PM programming' },
      { icon: 'star', label: 'Seat reservations in the app' },
      { icon: 'coffee', label: 'Lunch included with every symposium' },
    ],
    note: 'Reservations open two weeks before the meeting.',
  },
  'more-awardees': {
    icon: 'award',
    accent: 'gold',
    title: 'Awardees',
    description:
      'This year’s honorees — gold medalists, distinguished educators, and the ' +
      'resident and fellow award winners, with citations and ceremony times.',
    highlights: [
      { icon: 'award', label: '2026 Gold Medal recipients' },
      { icon: 'users', label: 'Resident & fellow research awards' },
      { icon: 'calendar', label: 'Ceremony times in your schedule' },
    ],
    note: 'Honorees are announced with the final program.',
  },
  'more-sponsors': {
    icon: 'briefcase',
    accent: 'teal',
    title: 'Sponsors',
    description:
      'The companies supporting ARRS 2026 — booth locations, in-app materials, and ' +
      'the technical exhibit floorplan.',
    highlights: [
      { icon: 'briefcase', label: 'Exhibitor directory with booths' },
      { icon: 'star', label: 'Product theater schedule' },
      { icon: 'compass', label: 'Exhibit hall wayfinding' },
    ],
    note: 'The exhibitor directory opens with the meeting.',
  },
  'claim-credit': {
    icon: 'award',
    accent: 'gold',
    title: 'Claim Credit',
    description:
      'Claim CME for the sessions you attend and the recordings you complete — with your ' +
      'transcript and certificates in one place.',
    highlights: [
      { icon: 'award', label: 'One-tap claiming after each session' },
      { icon: 'file-text', label: 'Downloadable transcript & certificates' },
      { icon: 'trending-up', label: 'Progress toward your 32-credit goal' },
    ],
    note: 'Claiming opens April 12 with the meeting.',
  },
  'more-donors': {
    icon: 'heart',
    accent: 'violet',
    title: 'Donor Wall',
    description:
      'Recognizing the individuals and institutions whose giving supports ARRS ' +
      'scholarships, research awards, and education.',
    highlights: [
      { icon: 'heart', label: 'Roentgen Fund honor roll' },
      { icon: 'award', label: 'Scholarships your gifts made possible' },
      { icon: 'star', label: 'Ways to give during the meeting' },
    ],
    note: 'The 2026 honor roll publishes at the opening ceremony.',
  },
};
