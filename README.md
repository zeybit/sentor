# Sentor — Gökyüzü Haritam

A bilingual (TR/EN) astrology application whose interpretation layer is **fully rule-based**: no LLM calls, no backend, no accounts. One TypeScript codebase ships to web, iOS and Android, and all computation runs on the device.

The interesting part is not the horoscope; it is the engineering problem underneath: an ephemeris-accurate calculation engine, a large corpus of hand-authored interpretation data, and a thin UI that composes the two without either knowing about the other.

## Why it is built this way

| Decision | Reason |
|---|---|
| **Rule-based interpretation, no LLM** | Output is deterministic, reviewable and free to run. Every sentence can be traced to a table entry and a calculated condition. |
| **Local-first, no server** | Birth data is personal. It never leaves the device (AsyncStorage), there is no auth surface, and hosting is a static bundle. |
| **Engine / content / UI separation** | Calculation, text and presentation change at different rates and for different reasons, so they live in separate layers with one-way dependencies. |
| **One codebase, three targets** | Expo + `react-native-web`; native-only code (notifications, widgets) is isolated so it is not bundled for web. |

## Architecture

```mermaid
flowchart LR
  subgraph engine["src/engine — pure functions"]
    A[astro.ts<br/>ephemeris, houses, aspects]
    B[techniques.ts<br/>synastry, composite, Davison]
    C[breakup / horary / tier / timeline]
  end
  subgraph content["src/content — data tables"]
    D[interpretation corpus<br/>TR/EN, ~100 modules]
    E[synLookup / compLookup<br/>keyed resolvers]
  end
  subgraph ui["src/ui + src/screens"]
    F[screens, charts, share cards]
  end
  S[(store.tsx<br/>AsyncStorage)]
  A --> B --> C
  C --> F
  D --> E --> F
  S <--> F
```

- **`src/engine/` (~4.5k LOC): pure and UI-free.** Takes a `BirthInput`, returns a `Chart`. Planet positions come from `astronomy-engine`; house systems (11), progressions, solar arc, returns, synastry cross-aspects, composite/Davison construction, horary judgement and the breakup-indicator analysis are all plain functions, so they are testable in isolation with `tsx`.
- **`src/content/` (~100 modules, ~18k LOC): data, not logic.** Interpretation text is stored as typed tables keyed by planet/sign/house/aspect. Resolvers (`synLookup.ts`, `compLookup.ts`) merge the table shards and look up by key, with a defined fallback path when a hand-written entry does not exist. Adding a reading means adding rows; no control flow changes.
- **`src/ui/` + `src/screens/` (~8k LOC): composition only.** Screens ask the engine for facts and the content layer for words, then render. Shared primitives live in `kit.tsx`; share cards are generated as SVG.
- **State:** `store.tsx` holds the active profile and saved people. Persistence is device-local.
- **Native-only code** (daily notification, home-screen widget) sits under `src/native/` and `src/widgets/` and is excluded from the web bundle.

### Notable design details

- **Side-aware synastry text.** Synastry readings are written from the reader's point of view. Table entries carry separate `x`/`y` sides, and a placeholder system (`{O}`, `{Onun}`, `{Ona}`…) inflects the other person's name with correct Turkish vowel harmony at render time, falling back to pronouns when no name is set.
- **Graceful degradation on missing data.** Without a birth time, houses and the Ascendant are not computed and the UI says so explicitly instead of guessing.
- **Honest scope limits.** Some features are intentionally absent (e.g. health and lifespan judgements in horary), and sign-level heuristics such as the tier list are labelled as such in the UI.

## Correctness

Astronomy is the part that must not be approximate, so it is checked against an independent reference:

- `npm run verify` compares 400 random charts against **Swiss Ephemeris**. Last recorded result: planets within 21″, house cusps / ASC / MC within 0.3″, zero sign/house/retrograde mismatches; Lilith (mean apogee) differs by about 7′.
- The 11 house systems, sidereal zodiac, asteroids, progressions, solar returns, lunar phases and sunrise are covered by the same harness.
- Local birth time is converted to UTC through the IANA tz database (`@js-joda/timezone`), including historical DST changes.
- Horary timing is tested separately: `npx tsx test/horary.ts`.

Type safety is enforced with `tsc --noEmit` (`npm run typecheck`).

## Stack

Expo SDK 58 · React Native 0.88 · React 19 · TypeScript 6 · `react-native-web` · `astronomy-engine` · `@js-joda` · `react-native-svg` · Cloudflare Workers (static assets)

## Running it

```bash
npm install
npx expo start            # Expo Go / simulator
npm run typecheck
npm run verify            # accuracy harness vs Swiss Ephemeris
npm run build:web         # static build -> dist/
```

Store builds: `npx eas-cli@latest build --platform android|ios`.

## Deployment

Pushes to `main` build the web target and deploy it to Cloudflare Workers as a static site (`wrangler.jsonc`). Android builds run from `.github/workflows/android.yml`.

## Trade-offs and what I would do next

- **Corpus consistency is the main risk.** Hand-written content grows faster than anyone can proofread. A lint step that detects duplicated or near-duplicate sentences across tables would catch drift automatically.
- **Screen-level tests are thin.** The engine has a verification harness; the UI is checked manually. Snapshot or interaction tests on the main flows would be the next investment.
- **No sync.** Local-first means data does not follow the user to a new device. An encrypted export/import of profiles is the smallest fix that does not introduce a backend.

## Docs

- [Feature reference (Turkish)](docs/FEATURES.tr.md)

## Disclaimer

Astrology is not scientifically validated. The app is for entertainment and personal reflection, and says so in-app.
