# ARRS 2026 Annual Meeting Portal — Mobile

Expo + React Native prototype of the mobile companion app for the ARRS 2026
Annual Meeting. This phase covers the project foundation, the design system,
the navigation shell, the launch and branded splash experiences, and the Home
screen.

## Running it

```bash
npm install
npm start        # then press i for iOS, a for Android
npm run ios      # or launch straight into the iOS simulator
```

Checks:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # expo lint
npx expo-doctor     # dependency + config diagnostics
```

## Structure

```
app/                       Expo Router routes
  _layout.tsx              Root stack; hides the native splash, gates the branded one
  (tabs)/_layout.tsx       Bottom tab bar
  (tabs)/index.tsx         Home
  (tabs)/schedule.tsx      placeholder
  (tabs)/explore.tsx       placeholder
  (tabs)/more.tsx          placeholder

src/
  components/common/       ArrsMark, Card, IconTile, ActionPill,
                           ProgressBar, SectionLabel, PlaceholderScreen
  components/home/         One component per Home section
  components/splash/       BrandedSplash, SplashWordmark
  theme/                   colors, spacing, radius, typography, shadows
  data/mockMeetingData.ts  Stand-in for the meeting API
  types/meeting.ts         Domain model
  hooks/                   useReducedMotion, usePressScale

assets/images/             splash artwork, launch icon, app icons
references/                approved design references (not shipped in the app)
```

## Conventions

- **Colours, spacing, radii, type and elevation come from `src/theme`.** No
  component defines a brand colour or an off-scale spacing value of its own.
- **Content comes from `src/data/mockMeetingData.ts`**, typed by
  `src/types/meeting.ts`. Components receive data as props; no screen holds a
  content literal.
- **Images are optional on every model.** Where final artwork has not been
  supplied, the component renders a neutral placeholder and the real asset
  drops in as a data change. See "Pending assets" below.
- **Motion is restrained**: opacity and transform only, no springs, and every
  animation respects the OS Reduce Motion setting.

## Pending assets

These are placeholders today. Each is a single optional field on the mock data —
uncomment the `require` and the component picks it up with no other change.

| Asset | Field | Placeholder in use |
|---|---|---|
| Mascot / profile avatar | `attendee.avatar` | Navy initial in the yellow ring |
| Up Next radiology artwork | `upNext.artwork` | Soft gradient depth field |
| Speaker headshot | `upNext.speaker.headshot` | Neutral person glyph |
| Continue Watching still | `continueWatching.thumbnail` | Navy plate with play affordance |
| Store merchandise photo | `store.image` | Tinted plate in the same footprint |

`ArrsMark` is reconstructed as SVG from the approved references. Replacing it
with an official ARRS asset means editing that one component.
