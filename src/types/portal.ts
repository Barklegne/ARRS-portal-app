import type { ComponentProps } from "react";
import type { MaterialCommunityIcons } from "@expo/vector-icons";
import type { Href } from "expo-router";
import type { ImageSourcePropType } from "react-native";

import type { Tone } from "@/theme/palettes";

/**
 * Domain model for Meeting Portal 2027 — the attendee companion to the ARRS
 * 2027 Annual Meeting in Denver. Content mirrors what the previous meeting web portal
 * offered, reshaped for a phone.
 */

/** The three Home directions management is choosing between. */
export type HomeDesign = "summit" | "briefing" | "mosaic";

export type GlyphName = ComponentProps<typeof MaterialCommunityIcons>["name"];

export interface MeetingEdition {
  /** "ARRS 2027" */
  shortName: string;
  /** "Annual Meeting" */
  title: string;
  /** "Meeting Portal 2027" — the product name. */
  portalName: string;
  city: string;
  region: string;
  /** Pre-formatted, e.g. "May 2–5, 2027". */
  dateRange: string;
}

export interface Attendee {
  firstName: string;
  fullName: string;
  avatar?: ImageSourcePropType;
}

export type DestinationGroup = "program" | "onsite" | "community";

/** A portal destination — the twelve tiles of the previous meeting web home. */
export interface PortalDestination {
  id: string;
  title: string;
  /** One short line of context, e.g. "Floorplans & venue guide". */
  subtitle: string;
  icon: GlyphName;
  tone: Tone;
  group: DestinationGroup;
  href: Href;
  /** Reached from the tab bar, so Home doesn't repeat it as a card. */
  inTabBar?: boolean;
  /** A live figure shown on the destination's row card (e.g. CME progress). */
  highlight?: DestinationHighlight;
  /** Present when Home features the destination as a full-width imaging card. */
  feature?: DestinationFeature;
}

/** A live figure on a destination's card: "18.50 / 30" with optional progress. */
export interface DestinationHighlight {
  value: string;
  label: string;
  /** 0–1; drawn as a slim progress bar when present. */
  progress?: number;
}

/** Imagery and copy for a destination shown as a featured imaging card. */
export interface DestinationFeature {
  image: ImageSourcePropType;
  eyebrow: string;
  ctaLabel: string;
  /** Two short viewer-style annotations drawn over the image. */
  annotations: readonly [string, string];
}

export interface DestinationGroupInfo {
  id: DestinationGroup;
  label: string;
}

export interface CreditSummary {
  claimed: number;
  available: number;
  /** Which meeting the credit belongs to, e.g. "ARRS 2027". */
  source: string;
}

export interface MerchProduct {
  id: string;
  name: string;
  image: ImageSourcePropType;
}

/**
 * The donation promotion: merch (Rayven, apparel) bought to support ARRS. It
 * links out to the donation page; there is no in-app commerce.
 */
export interface MerchPromotion {
  eyebrow: string;
  headline: string;
  body: string;
  ctaLabel: string;
  url: string;
  heroImage: ImageSourcePropType;
  products: MerchProduct[];
}

/** Discover Roentgen — the meeting game, featured inside the portal. */
export interface FeaturedGame {
  name: string;
  /** Small label on the feature, e.g. "New in the app". */
  badge: string;
  tagline: string;
  ctaLabel: string;
  href: Href;
  /** The Röntgen medal — the game's prize, standing on the card's stage. */
  medal: ImageSourcePropType;
  /** The card's stage: a navy ground with a gold arc and floor reflection. */
  stage: ImageSourcePropType;
}

/** Rayven, the ARRS mascot, who greets attendees on Home. */
export interface Mascot {
  name: string;
  image: ImageSourcePropType;
  /** Head-and-shoulders crop, for round avatars. */
  avatar: ImageSourcePropType;
}

export type SocialPlatform =
  "facebook" | "x" | "instagram" | "linkedin" | "youtube";

export interface FooterContent {
  social: { platform: SocialPlatform; label: string; url: string }[];
  links: { label: string; url: string }[];
  copyright: string;
  society: string;
}

export interface HomeContent {
  meeting: MeetingEdition;
  attendee: Attendee;
  destinations: PortalDestination[];
  destinationGroups: DestinationGroupInfo[];
  credits: CreditSummary;
  merch: MerchPromotion;
  featuredGame: FeaturedGame;
  mascot: Mascot;
  footer: FooterContent;
}

/** Which Sponsors / Donor Wall direction is showing; reviewers switch from More. */
export type SponsorsDesign = "gallery" | "directory";
export type DonorsDesign = "wall" | "editorial";

export interface Sponsor {
  id: string;
  name: string;
  /** What they do, e.g. "Pharmaceuticals". */
  descriptor: string;
  /** Monogram shown until a logo file is supplied, e.g. "Az". */
  monogram: string;
  /** Monogram tint, echoing the sponsor's brand colour. */
  hue: string;
  /** Official logo; when present it is shown on a white plate instead of the monogram. */
  logo?: ImageSourcePropType;
  url: string;
}

export interface SponsorsContent {
  eyebrow: string;
  title: string;
  thanks: string;
  sponsors: Sponsor[];
}

export interface Donor {
  id: string;
  name: string;
  /** Portrait; initials are shown until one is supplied. */
  portrait?: ImageSourcePropType;
  quote: string;
  /** Dedications, e.g. "In memory of: …". */
  dedications?: string[];
}

export interface DonorsContent {
  eyebrow: string;
  title: string;
  thanks: string;
  fund: string;
  giveLabel: string;
  giveUrl: string;
  medal: ImageSourcePropType;
  donors: Donor[];
}

export interface Exhibitor {
  id: string;
  name: string;
  /** Short brand wordmark shown on the logo plate until a logo file is supplied. */
  wordmark: string;
  /** Wordmark colour, echoing the brand. */
  hue: string;
  logo?: ImageSourcePropType;
  productType: string;
  booth: string;
}

export interface ExhibitorsContent {
  eyebrow: string;
  title: string;
  intro: string;
  hours: string;
  productTypes: string[];
  exhibitors: Exhibitor[];
}
