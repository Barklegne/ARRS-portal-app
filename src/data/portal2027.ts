import type { HomeContent } from '@/types/portal';

/**
 * Stand-in for the Meeting Portal 2027 API.
 *
 * Destinations are the twelve tiles of the previous meeting web portal home; meeting
 * facts (Denver, May 2–5, 2027) match the Discover Roentgen 2027 project.
 * Social and Terms of Use links are the live ARRS URLs.
 *
 * Placeholders to replace before release:
 * - `merch.url` — the donation merch page has not been supplied.
 * - `featuredGame.href` — a preview screen until Discover Roentgen is built
 *   into the portal.
 * - Merch photography is placeholder product imagery.
 */
/** The attendee's CME tally — shown on the credit ring and the Claim Credit card. */
const credits = {
  claimed: 18.5,
  available: 30,
  source: 'ARRS 2027',
};

export const homeContent: HomeContent = {
  meeting: {
    shortName: 'ARRS 2027',
    title: 'Annual Meeting',
    portalName: 'Meeting Portal 2027',
    city: 'Denver',
    region: 'Colorado',
    dateRange: 'May 2–5, 2027',
  },

  attendee: {
    firstName: 'Barkelegne',
    fullName: 'Barkelegne Gatahun',
  },


  destinationGroups: [
    { id: 'program', label: 'Program' },
    { id: 'onsite', label: 'In Person' },
    { id: 'community', label: 'Community' },
  ],

  destinations: [
    {
      id: 'my-schedule',
      title: 'My Schedule',
      subtitle: 'Your saved sessions',
      icon: 'calendar-star',
      tone: 'royal',
      group: 'program',
      href: '/schedule',
      inTabBar: true,
    },
    {
      id: 'sessions',
      title: 'Sessions',
      subtitle: 'Browse the full program',
      icon: 'presentation-play',
      tone: 'sky',
      group: 'program',
      href: '/explore',
      inTabBar: true,
    },
    {
      id: 'posters',
      title: 'Online Posters',
      subtitle: 'Electronic exhibits',
      icon: 'monitor-dashboard',
      tone: 'teal',
      group: 'program',
      href: { pathname: '/coming-soon', params: { id: 'cat-posters' } },
    },
    {
      id: 'abstracts',
      title: 'Abstracts',
      subtitle: 'Search the abstract program',
      icon: 'text-box-search-outline',
      tone: 'violet',
      group: 'program',
      href: { pathname: '/coming-soon', params: { id: 'cat-abstracts' } },
    },
    {
      id: 'claim-credit',
      title: 'Claim Credit',
      subtitle: 'CME & certificates',
      icon: 'certificate-outline',
      tone: 'gold',
      group: 'program',
      href: { pathname: '/coming-soon', params: { id: 'claim-credit' } },
      highlight: {
        value: `${credits.claimed.toFixed(2)} / ${credits.available}`,
        label: `CME credits · ${credits.source}`,
        progress: credits.claimed / credits.available,
      },
    },
    {
      id: 'key-case',
      title: 'Key Case Challenge',
      subtitle: 'Test your diagnosis',
      icon: 'key-variant',
      tone: 'peak',
      group: 'program',
      href: { pathname: '/coming-soon', params: { id: 'challenge' } },
      feature: {
        image: require('@/assets/images/imaging/chest-xray.jpg'),
        eyebrow: 'Case of the day',
        ctaLabel: 'Start challenge',
        annotations: ['PA · Chest', 'W 2000 L 500'],
      },
    },
    {
      id: 'in-person',
      title: 'In-Person Info',
      subtitle: 'Floorplans & venue guide',
      icon: 'map-marker-radius-outline',
      tone: 'sky',
      group: 'onsite',
      href: '/room-map',
    },
    {
      id: 'lunch-symposia',
      title: 'Lunch Symposia',
      subtitle: 'Industry-hosted sessions',
      icon: 'silverware-fork-knife',
      tone: 'gold',
      group: 'onsite',
      href: '/lunch-symposia',
    },
    {
      id: 'connection-quad',
      title: 'Connection Quad',
      subtitle: 'Exhibitors & booths',
      icon: 'account-group-outline',
      tone: 'teal',
      group: 'onsite',
      href: '/connection-quad',
    },
    {
      id: 'sponsors',
      title: 'Sponsors',
      subtitle: 'Exhibitors & partners',
      icon: 'handshake-outline',
      tone: 'royal',
      group: 'onsite',
      href: '/sponsors',
    },
    {
      id: 'awardees',
      title: 'Awardees',
      subtitle: 'Honors & recognition',
      icon: 'medal-outline',
      tone: 'gold',
      group: 'community',
      href: { pathname: '/coming-soon', params: { id: 'more-awardees' } },
    },
    {
      id: 'donor-wall',
      title: 'Donor Wall',
      subtitle: 'Thank you, supporters',
      icon: 'hand-heart-outline',
      tone: 'peak',
      group: 'community',
      href: '/donor-wall',
    },
  ],


  credits,

  merch: {
    eyebrow: 'Give back',
    headline: 'Wear it.\nGive back.',
    body: 'Take home Rayven and ARRS gear — every purchase is a donation to ARRS.',
    ctaLabel: 'Donate with merch',
    url: 'https://arrs.org',
    heroImage: require('@/assets/images/brand/merch-display.jpg'),
    products: [
      { id: 'hoodie', name: 'ARRS Hoodie', image: require('@/assets/images/store-product-hoodie.webp') },
      { id: 'tee', name: 'Event Tee', image: require('@/assets/images/store-product-event-tee.webp') },
      { id: 'tumbler', name: 'Tumbler', image: require('@/assets/images/store-product-tumbler.webp') },
      { id: 'hat', name: 'Logo Cap', image: require('@/assets/images/store-product-logo-hat.webp') },
    ],
  },

  featuredGame: {
    name: 'Discover Roentgen 2027',
    badge: 'New in the app',
    tagline: 'Explore the exhibit hall, collect stamps, and win prizes in Denver.',
    ctaLabel: 'Play now',
    href: {
      pathname: '/coming-soon',
      params: {
        title: 'Discover Roentgen 2027',
        description:
          'The meeting game moves inside the portal: explore the exhibit hall, collect stamps, and win prizes in Denver.',
      },
    },
    medal: require('@/assets/images/brand/roentgen-medal.png'),
    stage: require('@/assets/images/brand/discover-roentgen-stage.jpg'),
  },

  mascot: {
    name: 'Rayven',
    image: require('@/assets/images/brand/rayven.png'),
    avatar: require('@/assets/images/brand/rayven-avatar.png'),
  },

  footer: {
    social: [
      { platform: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/AmericanRoentgenRaySociety/' },
      { platform: 'x', label: 'X', url: 'https://x.com/ARRS_Radiology' },
      { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/arrs_radiology/' },
      { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/arrs' },
      { platform: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/user/ARRSTube' },
    ],
    links: [
      { label: 'Terms of Use', url: 'https://arrs.org/ARRSLIVE/ARRSLIVE/AboutARRS/TermsOfUse.aspx' },
      { label: 'Privacy', url: 'https://arrs.org/ARRSLIVE/ARRSLIVE/AboutARRS/PrivacyPolicy.aspx' },
    ],
    society: 'American Roentgen Ray Society',
    copyright: '© 2027 American Roentgen Ray Society, ARRS. All rights reserved.',
  },
};

/** Destinations shown as Home cards — everything not already in the tab bar. */
export const homeDestinations = homeContent.destinations.filter((d) => !d.inTabBar);
