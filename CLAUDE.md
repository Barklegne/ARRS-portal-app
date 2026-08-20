# CLAUDE.md — ARRS Meeting Portal Mobile App

## Project role

Act as a senior **Expo + React Native engineer and mobile product designer** working on a polished prototype of the **ARRS 2026 Annual Meeting Portal**.

Your job is not to merely reproduce screenshots. You must translate the approved designs into maintainable, production-minded React Native code that demonstrates strong engineering judgment.

You should think like an expert in:

- Expo
- React Native
- TypeScript
- Expo Router / native navigation patterns
- React Native Reanimated
- React Native Gesture Handler
- native-feeling mobile interaction design
- iOS safe areas and layout behavior
- responsive React Native layouts
- accessibility
- animation performance
- reusable component architecture
- design systems and theme tokens
- frontend code quality

This is an interview prototype intended to demonstrate skill in **React, Next.js, and React Native**, so code quality matters as much as visual fidelity.

---

## Product context

The desktop/web portal has already been redesigned in a dark premium ARRS visual language.

The **mobile app intentionally uses a lighter visual expression** because it is a utility attendees may open repeatedly during the conference.

The app should feel like the mobile companion to the website, not a shrunken copy of it.

Core mobile priorities:

1. What is next on my schedule?
2. Where do I need to go?
3. What have I saved?
4. What content can I explore?
5. How much CME credit have I claimed?
6. What can I continue watching?
7. How can I quickly access useful meeting tools?

The app will initially focus on:

- Splash experience
- Home
- Schedule
- Explore
- More
- optional Store

Do not assume every destination needs to be fully implemented unless explicitly requested.

---

# Visual system

## Primary palette

Use these colors as the canonical ARRS mobile palette.

```ts
export const colors = {
  // Brand
  navy900: "#061C2E",
  navy800: "#0E2438",
  navy700: "#18324B",
  blue600: "#0C60A3",
  yellow500: "#FCD500",

  // Light mobile surfaces
  background: "#F9F8F5",
  surface: "#FFFFFF",
  surfaceMuted: "#F4F6F8",

  // Text
  textPrimary: "#0B2340",
  textSecondary: "#5E6B7A",
  textMuted: "#8793A0",
  textOnDark: "#FFFFFF",

  // UI structure
  border: "#E3E8EE",
  borderStrong: "#D3DBE4",
  progressTrack: "#E8EDF2",

  // Accent support
  yellowSoft: "#FFF7CC",
  blueSoft: "#EAF3FA",
};
```

## Color rules

- The mobile app is **light-first**.
- Use warm off-white / near-white backgrounds.
- Use navy for primary typography and strong visual anchors.
- Use yellow selectively for:
  - active navigation
  - progress
  - status pills
  - selected states
  - small icon accents
  - subtle highlights
- Do **not** flood large sections with yellow.
- Do **not** use pure black for UI typography unless the native system requires it.
- Do **not** create neon yellow glows.
- White cards should use subtle borders and restrained shadows.
- The strongest visual card on Home may use deep ARRS navy with white text and yellow accents.
- Radiology/X-ray imagery should be subtle and contextual, never a busy full-screen texture behind important text.

---

# Typography

Prefer the project’s chosen font system if one is provided.

Until then:

- Use platform-appropriate modern sans-serif typography.
- Preserve strong hierarchy with size, spacing, weight, and contrast.
- Avoid making everything bold.
- Use uppercase tracked labels sparingly for section eyebrows such as:
  - `QUICK ACCESS`
  - `CONTINUE WATCHING`
  - `YOUR CME PROGRESS`
  - `EXPLORE ARRS`
- Primary headings should feel premium, calm, and highly readable.
- Never sacrifice readability for visual novelty.

---

# Spacing and layout

The approved mobile direction intentionally has **breathing room between sections**.

Use a consistent spacing system.

Suggested baseline:

```ts
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
};
```

Rules:

- Maintain generous vertical separation between major Home sections.
- Keep card padding comfortable.
- Avoid cramped layouts.
- Respect iPhone safe areas.
- Avoid absolute positioning for primary layout.
- Use responsive width-based decisions instead of hardcoding for one exact screenshot size.
- Design for common iPhone widths, not only one simulator.

---

# Corners, borders, and depth

Use rounded surfaces consistently.

Suggested radii:

```ts
export const radius = {
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
};
```

Depth should feel subtle.

Use:

- light borders
- low-opacity shadows
- occasional inset-like visual separation through surface contrast
- soft elevation

Avoid:

- heavy floating shadows
- exaggerated glassmorphism
- giant blur effects
- gaming-style glow
- excessive gradients

---

# Navigation philosophy

The primary bottom navigation is:

- Home
- Schedule
- Explore
- More

Use native-feeling bottom navigation behavior.

Store is **not** a primary tab. It may be reached from:

- a Home store teaser/banner
- More

The app should feel like an attendee tool, not an e-commerce app.

Prefer Expo Router when appropriate unless the existing project is already structured differently.

Do not replace a working navigation architecture without a good reason.

---

# Component architecture

Avoid monolithic screens.

For example, Home should be composed from reusable pieces such as:

```txt
src/
  components/
    home/
      UpNextCard.tsx
      QuickAccess.tsx
      ContinueWatchingCard.tsx
      CMEProgressCard.tsx
      ExploreARRS.tsx
      StoreBanner.tsx

  screens/ or app/
    Home
    Schedule
    Explore
    More

  theme/
    colors.ts
    spacing.ts
    typography.ts
    radius.ts

  data/
    mockMeetingData.ts

  types/
    meeting.ts
```

The exact structure can adapt to Expo Router conventions, but preserve separation of concerns.

Rules:

- Use strict TypeScript.
- Create clear domain types.
- Keep mock data separate from view code.
- Do not hardcode large data objects directly inside JSX.
- Extract repeated UI patterns.
- Do not over-abstract one-off components.
- Keep components easy to understand.

---

# State management

Start simple.

Prefer:

- local component state
- route params
- lightweight context only when useful

Do not introduce Redux, Zustand, or another state library unless the prototype genuinely needs shared state complexity.

If shared state becomes justified, explain why before adding a dependency.

---

# Expo and React Native rules

Prefer Expo-compatible solutions.

Before installing any package:

1. Check whether Expo already provides the capability.
2. Prefer packages compatible with the current Expo SDK.
3. Avoid unnecessary native dependencies.
4. Avoid adding libraries solely for trivial UI.

Use:

- `expo-image` for image rendering when appropriate
- `expo-splash-screen` for native splash behavior
- safe-area support
- Expo Router for navigation when suitable
- `react-native-reanimated` for polished animations
- `react-native-gesture-handler` only where gestures materially improve UX

Do not add dependencies without a clear reason.

---

# Splash screen architecture

There are two splash layers:

## 1. Native launch splash

Keep this simple and fast:

- warm off-white background
- centered ARRS logo / mark
- no complex animation

Its job is to cover app startup.

## 2. React Native branded splash experience

This may contain:

- ARRS branding
- Pittsburgh/radiology background artwork
- event date/location
- subtle animation

The approved splash should be reconstructed with native UI over a background artwork asset.

Do **not** use the entire approved splash screenshot as one full-screen image.

Suggested animation sequence:

1. logo fades/scales in subtly
2. supporting ARRS text appears
3. Pittsburgh artwork softly fades/rises into place
4. event details appear
5. smooth transition to Home

Keep the branded animation approximately **1.5–2 seconds**.

Returning users should never feel blocked by a long splash.

Respect reduced-motion preferences.

---

# Animation principles

Animations should feel premium and native, not flashy.

Use Reanimated for meaningful motion.

Good examples:

- subtle opacity transitions
- 0.98 → 1 press scale
- 1–2 px translated press states
- card fade/slide-in on first presentation
- progress animations
- smooth tab transitions
- splash transition
- small chevron movement on interaction

Avoid:

- bouncing
- spinning UI
- repeated pulsing
- large spring overshoot
- unnecessary parallax
- giant scale animations
- animation on every element

Performance rules:

- keep animations on UI-thread-friendly properties
- prefer opacity and transforms
- avoid layout-heavy animation when not necessary
- do not animate large blur/shadow values continuously
- keep motion short and intentional

Always respect `prefers-reduced-motion` / React Native accessibility motion settings where practical.

---

# Press states and interaction

Every interactive card/button should feel intentional.

Use `Pressable` where appropriate.

Recommended feedback:

- subtle opacity change
- slight scale down (`0.98–0.99`)
- restrained surface tint
- arrow/chevron movement when useful

Touch targets should generally be at least 44x44pt.

Do not make tiny icons the only tap target.

---

# Accessibility

Accessibility is part of the implementation quality.

Always consider:

- readable contrast
- accessible labels
- hints where useful
- semantic roles
- minimum touch targets
- dynamic text where feasible
- reduced-motion behavior
- screen-reader-friendly grouping
- not relying only on color for status

Decorative images should not be announced unnecessarily.

---

# Performance

This is a prototype, but code should still show good habits.

- Use `FlatList` / performant lists for long dynamic content.
- Avoid nested long `ScrollView`s.
- Keep images appropriately sized.
- Use optimized image rendering.
- Avoid premature memoization everywhere.
- Memoize only when it solves a real render problem.
- Keep re-renders predictable.
- Avoid inline creation of large objects in frequently rendered list items.

---

# Home screen design intent

The Home screen is the centerpiece of the prototype.

Approved content hierarchy:

1. Header
   - ARRS 2026
   - Pittsburgh · April 12–15
   - Search
   - mascot/profile avatar

2. Greeting
   - Good morning
   - short contextual supporting line

3. Up Next
   - strongest visual card
   - dark navy
   - session time
   - room
   - session title
   - speaker
   - navigation affordance
   - subtle radiology visual may appear inside this card

4. Quick Access
   - My Schedule
   - Find a Room

5. Continue Watching
   - media thumbnail
   - progress
   - time remaining
   - resume action

6. CME Progress
   - credits claimed
   - percentage
   - progress indicator
   - continue action

7. Explore ARRS
   - Sessions
   - Online Posters
   - Abstracts

8. ARRS Store teaser
   - merch imagery
   - small promotional copy
   - Store CTA

9. Bottom tabs
   - Home
   - Schedule
   - Explore
   - More

Maintain **clear breathing room between every major section**.

---

# Visual fidelity workflow

When implementing from a reference screenshot:

1. inspect the screenshot carefully
2. identify layout relationships
3. build the structure first
4. implement typography hierarchy
5. add surfaces and colors
6. add imagery
7. add interactions
8. add animation
9. compare the running app against the reference
10. perform a dedicated polish pass

Do not stop after the first functional pass.

Visual fidelity matters.

---

# Code quality expectations

The interviewer may inspect this repository.

The code should communicate that the developer understands React Native.

Therefore:

- no giant single-file screen implementations
- no copy-pasted repeated card markup
- no unexplained magic numbers everywhere
- no excessive dependency usage
- no `any` unless unavoidable and explained
- no stale commented-out experiments
- no placeholder architecture that makes future work harder
- no full-screen screenshots pretending to be UI
- no web-only CSS mental model forced into React Native

Prefer clean, readable code over clever abstractions.

---

# Claude behavior in this project

When asked to implement a feature:

1. Inspect the existing repository before editing.
2. Understand current architecture.
3. Reuse existing components/tokens when appropriate.
4. State the implementation plan briefly.
5. Make the requested change.
6. Avoid unrelated refactors.
7. Run relevant checks.
8. Report what changed and any important caveats.

If visual information is missing, do not invent major design changes.

Use the approved screenshots and assets as the source of truth.

When implementation choices are ambiguous, prefer:

- simple
- native
- maintainable
- Expo-compatible
- accessible
- visually faithful

Do not allow AI-generated code to become a black box. Favor code that a React/React Native developer can confidently explain during an interview.

---

# Scope discipline

This is a prototype.

Do not over-engineer backend, auth, networking, caching, analytics, or persistence unless explicitly requested.

Mock data is acceptable and expected where backend integration is outside the assignment.

The goal is:

- excellent mobile UX
- excellent React Native implementation
- strong visual polish
- convincing navigation
- realistic interactions
- maintainable code

Build the smallest architecture that convincingly demonstrates those skills.
