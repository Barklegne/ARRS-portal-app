import type { ImageSourcePropType } from 'react-native';
import type { Href } from 'expo-router';

/**
 * Domain model for the ARRS 2026 Annual Meeting Portal.
 *
 * Every image on a model is optional: the prototype renders a designed
 * fallback wherever final artwork has not been supplied, so dropping in the
 * real asset is a data change rather than a component change.
 */

/**
 * The product itself. "ARRS Portal" is the application; a Meeting (like
 * "ARRS 2026") is the current event hosted inside it — the masthead and
 * splash identify the portal, event surfaces identify the meeting.
 */
export interface Portal {
  /** Product name — "ARRS Portal". */
  name: string;
}

export interface Meeting {
  /** Display name, e.g. "ARRS 2026". */
  name: string;
  /** Long-form edition title for the splash, e.g. "2026 Annual Meeting". */
  edition: string;
  city: string;
  /** Pre-formatted date range, e.g. "April 12–15". */
  dateRange: string;
  /** Contextual line for the greeting, e.g. "Wednesday · Day 2 in Pittsburgh". */
  dayLabel: string;
}

export interface Attendee {
  firstName: string;
  /** Profile photograph. Falls back to initials when absent. */
  avatar?: ImageSourcePropType;
}

export interface Speaker {
  name: string;
  /** Headshot photograph; a typographic initials fallback renders without it. */
  avatar?: ImageSourcePropType;
}

export interface Session {
  id: string;
  title: string;
  /** Pre-formatted start time, e.g. "10:30 AM". */
  startTime: string;
  room: string;
  speaker: Speaker;
  /** Session artwork composited into the featured hero. */
  artwork?: ImageSourcePropType;
}

/**
 * A slide in the featured session hero. The first entry is always the
 * attendee's actual Up Next session; the rest are editorial picks.
 */
export interface FeaturedSession extends Session {
  /** Status flag, e.g. "Up next", "Recommended", "Later today". */
  flag: string;
  /** Supporting status detail, e.g. "Starts in 25 min". */
  flagDetail?: string;
  /** Label for the slide's primary action, e.g. "Find Room 301". */
  primaryAction: string;
}

export interface ContinueWatchingItem {
  id: string;
  title: string;
  /** Series or track the recording belongs to. */
  series: string;
  presenter: string;
  /** Watched fraction, 0–1. */
  progress: number;
  /** Pre-formatted remaining time, e.g. "25m left". */
  timeRemaining: string;
  /** YouTube video id for the prototype player. */
  youtubeId: string;
  /** Short editorial summary shown in the player. */
  description: string;
  /** Chapter markers, in playback order. */
  chapters: { time: string; title: string }[];
  /** CME incentive line for the player, e.g. credits earned on completion. */
  cmeNote: string;
  thumbnail?: ImageSourcePropType;
}

export interface CmeProgress {
  claimed: number;
  total: number;
}

/** A row in the Explore grouped list. */
export interface ExploreDestination {
  id: string;
  title: string;
  /** Trailing detail, e.g. a count ("412"). */
  detail?: string;
  /** Spoken alongside the title for screen readers. */
  detailLabel?: string;
  icon: 'monitor' | 'book-open' | 'list';
  /** Decorative icon voice from the shared accent palette. */
  accent?: ExploreAccent;
  href: Href;
}

/** A tile in the quick-actions row. */
export interface QuickAccessItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'calendar' | 'map-pin';
  /** Decorative icon voice from the shared accent palette. */
  accent?: ExploreAccent;
  href: Href;
}

export interface StoreTeaser {
  eyebrow: string;
  headline: string;
  subhead: string;
  ctaLabel: string;
  /** Merchandise photography filling the feature surface. */
  image?: ImageSourcePropType;
}

/** One purchasable item in the store's collection grid. */
export interface StoreProduct {
  id: string;
  name: string;
  /** Display price ("$32") — formatting is the API's job in production. */
  price: string;
  /** Studio product photography on the shared warm-cream backdrop. */
  image: ImageSourcePropType;
}

/** The store's hero merchandise item — the editorial feature card. */
export interface StoreFeaturedProduct extends StoreProduct {
  /** Small gold-accented collection label ("ARRS 2026 COLLECTION"). */
  eyebrow: string;
  ctaLabel: string;
}

/** Everything the Store screen renders. In production, one API response. */
export interface StoreContent {
  title: string;
  subtitle: string;
  featured: StoreFeaturedProduct;
  collectionTitle: string;
  products: StoreProduct[];
  /** The closing exclusivity note ("ARRS 2026 · Pittsburgh"). */
  footer: { line: string; note: string };
}

/** Mock scaffolding for the search prototype. */
export interface SearchContent {
  placeholder: string;
  recent: string[];
  categories: { id: string; title: string; detail: string; icon: 'monitor' | 'mic' | 'book-open' | 'file-text'; href: Href }[];
}

/** One attendee notification in the portal's lightweight inbox. */
export interface NotificationItem {
  id: string;
  /** Small tracked category line, e.g. "Up next", "Schedule update". */
  eyebrow: string;
  title: string;
  detail: string;
  icon: 'clock' | 'calendar' | 'award' | 'layers';
  unread: boolean;
  /** Where tapping the row lands after the sheet dismisses. */
  href?: Href;
}

/** Everything Home renders. In production this is one API response. */
export interface HomeContent {
  portal: Portal;
  meeting: Meeting;
  attendee: Attendee;
  featured: FeaturedSession[];
  quickAccess: QuickAccessItem[];
  continueWatching: ContinueWatchingItem;
  cme: CmeProgress;
  explore: ExploreDestination[];
  store: StoreTeaser;
  search: SearchContent;
}

/* ------------------------------------------------------------------ */
/* Schedule                                                            */
/* ------------------------------------------------------------------ */

/**
 * Lifecycle of a schedule entry. Statuses are authored in the mock data —
 * never derived from the device clock — so the approved demo state stays
 * deterministic. `scheduleContent.clock` records the fictional "now" the
 * statuses were written against.
 */
export type ScheduleSessionStatus = 'upcoming' | 'up-next' | 'live' | 'completed';

export type ScheduleCategory = 'Educational' | 'Symposium' | 'Workshop' | 'On demand';

export interface ScheduleSpeaker extends Speaker {
  /** Affiliation line under the name, e.g. "University of Washington". */
  organization?: string;
}

export interface ScheduleSession {
  id: string;
  title: string;
  /** Pre-formatted start time, e.g. "10:30 AM". */
  startTime: string;
  durationMinutes: number;
  room: string;
  /** Absent on special events (symposia, breaks). */
  speaker?: ScheduleSpeaker;
  /** Pre-formatted sponsor line for symposia, e.g. "Sponsored by GE HealthCare". */
  sponsor?: string;
  category: ScheduleCategory;
  /** Special events get a quieter, speakerless card and a gold marker. */
  kind: 'session' | 'event';
  status: ScheduleSessionStatus;
  /** Supporting status line for the featured state, e.g. "Starts in 25 min". */
  statusDetail?: string;
  /** Initial saved state; toggling is local screen state in the prototype. */
  saved: boolean;
  /** Editorial abstract for the details screen; a generic line renders without it. */
  description?: string;
}

export interface ScheduleDay {
  id: string;
  /** Short weekday for the day selector, e.g. "Wed". */
  weekday: string;
  /** Day-of-month numeral for the day selector, e.g. 15. */
  dayOfMonth: number;
  /** Editorial header, e.g. "Wednesday, April 15". */
  title: string;
  /** Chronological order. */
  sessions: ScheduleSession[];
}

/** Everything Schedule renders. In production this is one API response. */
export interface ScheduleContent {
  /** The fictional meeting clock the statuses assume, e.g. "10:05 AM". */
  clock: string;
  days: ScheduleDay[];
  /** Day open on first visit — the approved Wednesday demo state. */
  defaultDayId: string;
}

/* ------------------------------------------------------------------ */
/* Explore                                                             */
/* ------------------------------------------------------------------ */

/** One chip in the Explore topic row. */
export interface ExploreTopic {
  id: string;
  label: string;
}

/** The Featured Today editorial hero. */
export interface ExploreFeaturedTopic {
  id: string;
  /** Status line above the title, e.g. "Featured today". */
  eyebrow: string;
  title: string;
  /** Supporting line, e.g. "Explore 6 sessions shaping what's next". */
  description: string;
  /** Metadata beside the avatar stack, e.g. "14 speakers". */
  speakerCount: string;
  /** Faces shown in the overlapping stack. */
  speakers: Speaker[];
  /** Count folded into the stack's trailing "+N" seat. */
  extraSpeakers: number;
  ctaLabel: string;
  /** Editorial artwork; composed behind a directional scrim. */
  artwork?: ImageSourcePropType;
}

/** Accent voice of one discovery tile. Decorative only — never interactive. */
export type ExploreAccent = 'blue' | 'teal' | 'violet' | 'gold';

/** One of the four primary discovery tiles in the Explore grid. */
export interface ExploreCategoryTile {
  id: string;
  title: string;
  /** Supporting count/description, e.g. "412 sessions". */
  detail: string;
  icon: 'calendar' | 'monitor' | 'users' | 'file-text';
  accent: ExploreAccent;
  /** Small overlapping faces (the Speakers tile). */
  speakers?: Speaker[];
  /** Count folded into the avatar strip's "+N" seat. */
  extraSpeakers?: number;
}

/** The Key Case Challenge feature banner. */
export interface CaseChallengeTeaser {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  /** X-ray artwork; cropped to its imagery — native UI owns all copy. */
  artwork?: ImageSourcePropType;
}

/**
 * A discovery pick in the Recommended rail. Shaped as a full schedule
 * session so the shared Session Details screen renders it unchanged.
 */
export interface ExploreRecommendedSession extends ScheduleSession {
  /** Editorial day line for the details screen, e.g. "Wednesday, April 15". */
  dayTitle: string;
  /** Pre-formatted card meta pair, e.g. ["2:30 PM", "Room 204"]. */
  meta: [string, string];
}

/** One compact editorial card in the Trending research rail. */
export interface ResearchHighlight {
  id: string;
  /** Status line, e.g. "Most viewed". */
  flag: string;
  title: string;
  /** Content kind, e.g. "Online Poster". */
  kind: string;
  /** Subject area, e.g. "Artificial Intelligence". */
  topic: string;
  artwork?: ImageSourcePropType;
  /** Which side of the artwork survives the square thumbnail crop. */
  artworkFocus?: 'left' | 'right';
}

/** A row in the More to Explore grouped list. */
export interface ExploreListDestination {
  id: string;
  title: string;
  description: string;
  icon: 'map' | 'users' | 'coffee' | 'award' | 'briefcase' | 'heart';
  /** Real route when one exists (floorplans); others open the placeholder. */
  href?: Href;
}

/** Everything Explore renders. In production this is one API response. */
export interface ExploreContent {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  topics: ExploreTopic[];
  featured: ExploreFeaturedTopic;
  categories: ExploreCategoryTile[];
  challenge: CaseChallengeTeaser;
  recommended: ExploreRecommendedSession[];
  research: ResearchHighlight[];
  popularSpeakers: Speaker[];
  more: ExploreListDestination[];
}
