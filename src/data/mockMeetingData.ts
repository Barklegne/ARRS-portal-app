import type { HomeContent } from '@/types/meeting';

/**
 * Prototype content for the ARRS 2026 Annual Meeting Portal.
 *
 * This stands in for the meeting API. It is shaped exactly like the response a
 * `GET /home` endpoint would return, so swapping in a real fetch is a change to
 * the data layer only — no component touches a literal.
 */
export const homeContent: HomeContent = {
  // The product: the persistent masthead and splash identify the portal;
  // "ARRS 2026" below names the current event hosted inside it.
  portal: {
    name: 'ARRS Portal',
  },

  meeting: {
    name: 'ARRS 2026',
    edition: '2026 Annual Meeting',
    city: 'Pittsburgh',
    dateRange: 'April 12–15',
    dayLabel: 'Wednesday · Day 2 in Pittsburgh',
  },

  attendee: {
    firstName: 'Barklegne',
    avatar: require('@/assets/images/attendee-avatar.webp'),
  },

  // The first slide is the attendee's actual next session; the rest are
  // editorial picks that keep the hero alive without becoming marketing.
  featured: [
    {
      id: 'ses-1042',
      flag: 'Up next',
      flagDetail: 'Starts in 25 min',
      title: 'Abdominal Imaging Advances',
      startTime: '10:30 AM',
      room: 'Room 301',
      speaker: {
        name: 'Dr. Alana Whitfield',
        avatar: require('@/assets/images/speaker-alana-whitfield.webp'),
      },
      artwork: require('@/assets/images/session-abdominal.webp'),
      primaryAction: 'Find Room 301',
    },
    {
      id: 'ses-2210',
      flag: 'Recommended',
      flagDetail: 'Based on your schedule',
      title: 'AI in the Reading Room',
      startTime: '1:00 PM',
      room: 'Ballroom B',
      speaker: {
        name: 'Dr. Priya Raman',
        avatar: require('@/assets/images/speaker-priya-raman.webp'),
      },
      artwork: require('@/assets/images/session-ai-radiology.webp'),
      primaryAction: 'Add to schedule',
    },
    {
      id: 'ses-3105',
      flag: 'Later today',
      flagDetail: 'Seats available',
      title: 'MSK Precision Imaging',
      startTime: '3:15 PM',
      room: 'Room 210',
      speaker: {
        name: 'Dr. James Chen',
        avatar: require('@/assets/images/speaker-james-chen.webp'),
      },
      artwork: require('@/assets/images/session-msk.webp'),
      primaryAction: 'Add to schedule',
    },
  ],

  quickAccess: [
    {
      id: 'qa-schedule',
      title: 'My Schedule',
      subtitle: '3 sessions today',
      icon: 'calendar',
      accent: 'blue',
      href: '/schedule',
    },
    {
      id: 'qa-rooms',
      title: 'Find a Room',
      subtitle: 'Floorplans & maps',
      icon: 'map-pin',
      accent: 'teal',
      href: '/room-map',
    },
  ],

  continueWatching: {
    id: 'vod-318',
    title: 'MSK Intervention Updates',
    series: 'MSK Intervention Series',
    presenter: 'Dr. James Chen',
    progress: 0.38,
    timeRemaining: '25m left',
    youtubeId: 'FhaFRgcVnIU',
    description:
      'A case-based review of current image-guided musculoskeletal interventions — ' +
      'injection accuracy, post-procedure imaging, and evolving ultrasound technique. ' +
      'Recorded at ARRS 2025 and updated with new outcome data for this meeting.',
    chapters: [
      { time: '00:00', title: 'Introduction & series overview' },
      { time: '08:40', title: 'Image-guided injections: technique' },
      { time: '25:00', title: 'Ultrasound-guided interventions' },
      { time: '47:15', title: 'Case review & complications' },
    ],
    cmeNote: 'Earn 0.75 CME credits when you complete this recording.',
    thumbnail: require('@/assets/images/continue-watching.webp'),
  },

  cme: {
    claimed: 18,
    total: 32,
  },

  explore: [
    {
      id: 'exp-sessions',
      title: 'Sessions',
      detail: '412',
      detailLabel: '412 available',
      icon: 'monitor',
      accent: 'blue',
      href: '/explore',
    },
    {
      id: 'exp-posters',
      title: 'Online Posters',
      detail: '1,860',
      detailLabel: '1,860 posters',
      icon: 'book-open',
      accent: 'teal',
      href: '/explore',
    },
    {
      id: 'exp-abstracts',
      title: 'Abstracts',
      detailLabel: 'Browse meeting research',
      icon: 'list',
      accent: 'gold',
      href: '/explore',
    },
  ],

  store: {
    eyebrow: 'ARRS Store',
    headline: 'Bring ARRS home.',
    subhead: 'Exclusive meeting apparel & essentials',
    ctaLabel: 'Shop the collection',
    image: require('@/assets/images/store-hero.webp'),
  },

  search: {
    placeholder: 'Sessions, speakers, posters…',
    recent: ['Abdominal imaging', 'Dr. Whitfield', 'CME requirements'],
    categories: [
      { id: 'sc-sessions', title: 'Sessions', detail: '412 sessions', icon: 'monitor', href: '/explore' },
      { id: 'sc-speakers', title: 'Speakers', detail: '380 presenters', icon: 'mic', href: '/explore' },
      { id: 'sc-posters', title: 'Online Posters', detail: '1,860 posters', icon: 'book-open', href: '/explore' },
      { id: 'sc-abstracts', title: 'Abstracts', detail: 'Meeting research', icon: 'file-text', href: '/explore' },
    ],
  },
};
