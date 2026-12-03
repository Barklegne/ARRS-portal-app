# Meeting Portal 2027

Expo + React Native companion app for the **ARRS 2027 Annual Meeting** —
Denver, May 2–5, 2027.

The original take-home prototype (ARRS 2026, Pittsburgh, light theme) is
preserved on the `legacy-design` branch. `main` carries the 2027 redesign.

## Running it

```bash
npm install
npm start            # then press i for iOS
npm run ios          # or launch straight into the iOS simulator
```

Checks:

```bash
npm run typecheck    # tsc --noEmit
npm run lint         # expo lint
```

## Home design review

Home ships in three directions for management to choose between. All three
share one content model (`src/data/portal2027.ts`) and one set of navigation
actions (`src/components/home/useHomeActions.ts`); only presentation differs.

| | Design | Direction |
|---|---|---|
| A | **Summit** | Ambient Skia backdrop (drifting brand-colour glows, fading dot grid), slim greeting, a swipeable featured carousel (Discover Roentgen, ARRS Store, On Demand), then premium destination cards grouped Program / In Person / Community |
| B | **Briefing** | Case Catalog style: welcome masthead, then destinations as row cards behind Program / In Person / Community tabs |
| C | **Mosaic** | Bento grid — each destination a tile sized by importance, the richest showing status |

Every design leads with **Discover Roentgen 2027** as an in-app feature, and
focuses on the portal destinations (no countdown or agenda). My Schedule and
Sessions live in the tab bar rather than as Home cards.

Switch designs (the choice persists across launches):

- **More → Home design**
- **Long-press the ARRS mark** in the Home header
- **Link**: `exp://<host>:<port>/--/?design=briefing&theme=light`
  (`design` = `summit` | `briefing` | `mosaic`, `theme` = `dark` | `light`)

## Theme

Dark is the default; light is one tap away (header sun/moon, or More →
Appearance). Both schemes implement the same semantic `Palette`
(`src/theme/palettes.ts`), ported from the ARRS Case Catalog web app, so
components ask for roles (`c.surface`, `c.accentText`) rather than checking
the scheme. Typography is the Case Catalog pairing: Plus Jakarta Sans for
headings, Instrument Sans for text (`src/theme/fonts.ts`).

Themed components build styles with `useThemedStyles(makeStyles)` from
`src/preferences/PreferencesProvider.tsx`.

## Structure

```
app/
  _layout.tsx                 Fonts, preferences, splash handoff, modal stack
  (tabs)/index.tsx            Home — renders the selected design
  (tabs)/more.tsx             More — preferences and the design picker
  (tabs)/schedule.tsx         "My Schedule" tab — legacy (2026), not yet redesigned
  (tabs)/explore.tsx          "Sessions" tab — legacy (2026), not yet redesigned

src/
  preferences/                Scheme + home design context (persisted)
  theme/palettes.ts           Dark / light palettes, brand colours
  theme/fonts.ts              Font assets and type ramp
  components/portal/          Shared 2027 building blocks (top bar, footer,
                              destination cards, Discover Roentgen, merch…)
  components/home/summit/     Design A
  components/home/briefing/   Design B
  components/home/mosaic/     Design C
  data/portal2027.ts          2027 content (stand-in for the portal API)
  types/portal.ts             2027 domain model
```

## Status and placeholders

- **Redesigned:** splash, Home (×3), docked tab bar, More, bottom sheet.
  Schedule, Explore and the modal screens still use the 2026 light styling
  (`src/theme/colors.ts`, `typography.ts`) until they are redesigned.
- **Merch** is a promotion only — it opens an external page in the in-app
  browser. `merch.url` is a placeholder until the store link is supplied.
- **Discover Roentgen** opens a preview screen until the game is built into
  the portal.
- Merch photography is the 2026 product set; the app icon is still the 2026
  icon.
