import type { ExploreContent, ScheduleSpeaker } from '@/types/meeting';

/**
 * Prototype content for Explore — shaped like a `GET /explore` response, so
 * swapping in the real meeting API is a data-layer change only.
 *
 * The information architecture mirrors the legacy ARRS portal: the four
 * primary destinations (Sessions, Online Posters, Speakers, Abstracts) lead,
 * Key Case Challenge is elevated into an editorial feature, and the remaining
 * portal destinations live in the grouped list at the foot of the page.
 * My Schedule has its own tab and CME lives on Home, so neither repeats here.
 */

const speakers = {
  sarahKim: {
    name: 'Dr. Sarah Kim',
    organization: 'Radiology Associates',
    avatar: require('@/assets/images/speaker-sarah-kim.webp'),
  },
  alanaWhitfield: {
    name: 'Dr. Alana Whitfield',
    organization: 'University of Washington',
    avatar: require('@/assets/images/speaker-alana-whitfield.webp'),
  },
  jamesChen: {
    name: 'Dr. James Chen',
    organization: 'Stanford Medicine',
    avatar: require('@/assets/images/speaker-james-chen.webp'),
  },
  priyaRaman: {
    name: 'Dr. Priya Raman',
    organization: 'Mass General Brigham',
    avatar: require('@/assets/images/speaker-priya-raman.webp'),
  },
} satisfies Record<string, ScheduleSpeaker>;

export const exploreContent: ExploreContent = {
  title: 'Explore',
  subtitle: 'Discover everything at ARRS 2026',
  searchPlaceholder: 'Search sessions, speakers, posters…',

  topics: [
    { id: 'topic-for-you', label: 'For You' },
    { id: 'topic-ai', label: 'AI' },
    { id: 'topic-abdominal', label: 'Abdominal' },
    { id: 'topic-msk', label: 'MSK' },
    { id: 'topic-neuro', label: 'Neuro' },
    { id: 'topic-breast', label: 'Breast' },
    { id: 'topic-chest', label: 'Chest' },
    { id: 'topic-peds', label: 'Pediatric' },
  ],

  featured: {
    id: 'feat-ai-radiology',
    eyebrow: 'Featured today',
    title: 'The Future of AI in Radiology',
    description: "Explore 6 sessions shaping what's next",
    speakerCount: '14 speakers',
    speakers: [speakers.sarahKim, speakers.alanaWhitfield, speakers.jamesChen],
    extraSpeakers: 11,
    ctaLabel: 'Explore topic',
    artwork: require('@/assets/images/explore-ai-radiology-hero.webp'),
  },

  categories: [
    {
      id: 'cat-sessions',
      title: 'Sessions',
      detail: '412 sessions',
      icon: 'calendar',
      accent: 'blue',
    },
    {
      id: 'cat-posters',
      title: 'Online Posters',
      detail: '1,860 posters',
      icon: 'monitor',
      accent: 'teal',
    },
    {
      id: 'cat-speakers',
      title: 'Speakers',
      detail: '380 presenters',
      icon: 'users',
      accent: 'violet',
      speakers: [speakers.sarahKim, speakers.priyaRaman, speakers.jamesChen],
      extraSpeakers: 377,
    },
    {
      id: 'cat-abstracts',
      title: 'Abstracts',
      detail: 'Meeting research',
      icon: 'file-text',
      accent: 'gold',
    },
  ],

  challenge: {
    eyebrow: 'Key Case Challenge',
    title: 'Think you know the diagnosis?',
    subtitle: 'Put your radiology skills to the test.',
    ctaLabel: 'Start challenge',
    artwork: require('@/assets/images/key-case-challenge.webp'),
  },

  recommended: [
    {
      id: 'exp-rec-1',
      title: 'Imaging the Acute Abdomen',
      startTime: '2:30 PM',
      durationMinutes: 60,
      room: 'Room 204',
      speaker: speakers.sarahKim,
      category: 'Educational',
      kind: 'session',
      status: 'upcoming',
      saved: false,
      description:
        'A case-first walk through the acute abdomen: appendicitis mimics, bowel ' +
        'ischemia patterns, and the CT findings that change management in the first hour.',
      dayTitle: 'Wednesday, April 15',
      meta: ['2:30 PM', 'Room 204'],
    },
    {
      id: 'exp-rec-2',
      title: 'AI-Assisted Abdominal CT: Current Applications',
      startTime: '11:00 AM',
      durationMinutes: 45,
      room: 'Ballroom B',
      speaker: speakers.priyaRaman,
      category: 'Educational',
      kind: 'session',
      status: 'upcoming',
      saved: false,
      description:
        'Where AI assistance is already earning its place in abdominal CT — triage, ' +
        'lesion detection, and protocoling — and where the evidence still falls short.',
      dayTitle: 'Thursday, April 16',
      meta: ['Tomorrow', '11:00 AM'],
    },
    {
      id: 'exp-rec-3',
      title: "Liver Lesions: What's New in MRI",
      startTime: '9:15 AM',
      durationMinutes: 60,
      room: 'Room 210',
      speaker: speakers.jamesChen,
      category: 'Educational',
      kind: 'session',
      status: 'upcoming',
      saved: false,
      description:
        'Hepatobiliary contrast agents, LI-RADS updates, and the sequences that ' +
        'separate the lesions you can dismiss from the ones you cannot.',
      dayTitle: 'Thursday, April 16',
      meta: ['Thu, Apr 16', '9:15 AM'],
    },
  ],

  research: [
    {
      id: 'res-1',
      flag: 'Most viewed',
      title: 'Can AI Reduce Missed Findings on CT?',
      kind: 'Online Poster',
      topic: 'Artificial Intelligence',
      artwork: require('@/assets/images/trending-research.webp'),
      // The supplied artwork carries baked-in copy on its left half; the
      // thumbnail keeps only the brain imagery on the right.
      artworkFocus: 'right',
    },
    {
      id: 'res-2',
      flag: 'Most viewed',
      title: 'Radiomics in Predicting Treatment Response',
      kind: 'Online Poster',
      topic: 'Oncology',
      artwork: require('@/assets/images/session-abdominal.webp'),
      artworkFocus: 'right',
    },
  ],

  popularSpeakers: [
    speakers.sarahKim,
    speakers.alanaWhitfield,
    speakers.jamesChen,
    speakers.priyaRaman,
  ],

  more: [
    {
      id: 'more-floorplans',
      title: 'Floorplans & Venue',
      description: 'Navigate the meeting',
      icon: 'map',
      href: '/room-map',
    },
    {
      id: 'more-quad',
      title: 'Connection Quad',
      description: 'Connect with the ARRS community',
      icon: 'users',
    },
    {
      id: 'more-symposia',
      title: 'Lunch Symposia',
      description: 'Explore special programming',
      icon: 'coffee',
    },
    {
      id: 'more-awardees',
      title: 'Awardees',
      description: "Celebrate this year's honorees",
      icon: 'award',
    },
    {
      id: 'more-sponsors',
      title: 'Sponsors',
      description: 'Meet our meeting partners',
      icon: 'briefcase',
    },
    {
      id: 'more-donors',
      title: 'Donor Wall',
      description: 'Recognizing ARRS supporters',
      icon: 'heart',
    },
  ],
};
