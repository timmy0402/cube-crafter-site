# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing/documentation site for **Cube Crafter**, a Discord bot for the speedcubing community. The bot itself lives in a separate repo (`rubik-bot`); this site only showcases its features and commands and collects feature requests. Production URL is `https://cubecrafter.app`, hosted on **Vercel** (the repo is linked via `.vercel/`; the old Azure App Service workflow was removed).

## Commands

- `npm run dev` — start Next.js dev server
- `npm run build` — production build
- `npm run start` — serve the production build
- `npm run lint` — runs `eslint .` with the flat config in `eslint.config.mjs` (`eslint-config-next/core-web-vitals`). Next 16 removed `next lint`, and `next build` no longer lints, so run this separately. ESLint is pinned to v9 because `eslint-plugin-react` (pulled in by `eslint-config-next`) doesn't support v10 yet; keep `eslint-config-next` on the same version as `next`.

There is no test suite configured; `npm run build` is the main correctness check.

### Environment

`.env.local` (gitignored) defines:

- `DISCORD_BOT_TOKEN` — server-only, read by `src/app/api/stats/route.js` to fetch the live server count. Without it `/api/stats` returns 500 and `ServerCount` silently renders nothing.
- `NEXT_PUBLIC_FORMSPREE_ID` — Formspree form ID used by `FeatureRequestForm`. Because it is `NEXT_PUBLIC_`, it is inlined at build time, so it must also be set in the Vercel project's env vars, not just locally.

## Architecture

Next.js 16 **App Router**, React 19, JavaScript (no TypeScript). Path alias `@/*` → `src/*` (see `jsconfig.json`). `next.config.mjs` only defines `redirects()`: `/invite` → the Discord OAuth invite (307, kept temporary so the target can change without browser caching).

### Layout, SEO & Theming

- `src/app/layout.js` is the root layout: loads local Geist fonts, wraps children in `ThemeProvider`, renders `Navbar` + `Footer` around page content, mounts Vercel `<Analytics/>`, and owns site-wide SEO metadata (`metadataBase`, OpenGraph, robots, canonical, Google verification) plus `viewport`.
- Root metadata sets `title.template: "%s | Cube Crafter"`. Each page exports its own `metadata` with a short `title` and `description`. **Page files must therefore stay Server Components**: `metadata` cannot be exported from a `'use client'` file, so put interactivity in a client component under `src/components/` and render it from the page (see `feature-request/page.js` → `FeatureRequestForm`).
- The root `canonical` and `openGraph.url` are `'./'`, which Next resolves to each page's own address. Never put a fixed URL there: every page inherits it, and Google then treats them all as copies of that one page. A page that sets its own `openGraph` replaces the root object, so it must be complete.
- `ThemeProvider` (`src/components/ThemeProvider.jsx`) is a client component that stores `light`/`dark` in `localStorage` (falling back to `prefers-color-scheme`) and writes `data-theme` on `<html>`. It intentionally renders children unwrapped before mount to avoid hydration mismatch: don't call `useTheme()` from components that render during SSR without a mounted guard.
- All themeable colors are CSS custom properties in `src/app/globals.css` under `:root` and `[data-theme='dark']`. New colors should be added as semantic variables there, not hardcoded in component CSS.

### Routes

Each top-level folder under `src/app/` is a route:

- `/` (`page.js`): `Hero` + `FeaturesGrid`
- `features/`: renders the interactive `FeatureCube` carousel
- `commands/`: command reference; the list is a hardcoded `commands` array in `page.js`
- `scramble-api/`: documentation for the public API at `api.cubecrafter.app`, with a menu on the left (`ApiMenu`), live demos (`ScrambleDemo`, `TrainerDemo`) and a generated share image (`opengraph-image.js`). The content is in `reference.js`. Its `MENU` lists the section ids of `page.js`, so change the two together. Links between its sections are `SectionLink`s: a plain `<a href="#id">` breaks Back from another page, and `next/link` waits for the server
- `feature-request/`: Formspree-backed form (`FeatureRequestForm`, with a `_gotcha` honeypot)
- `contact/`, `policy/`, `terms/`: static pages

`sitemap.js` and `robots.js` are Next's file-based SEO conventions. **The sitemap is a hardcoded list**: when adding a route, add it to `sitemap.js` and, if it should be navigable, to the links in `Navbar.jsx`.

### API

Only one route: `src/app/api/stats/route.js` (Discord guild count via `GET https://discord.com/api/v10/users/@me/guilds?limit=200`, cached 1h with `next: { revalidate: 3600 }`). The endpoint caps at 200 per page; if the bot exceeds that, pagination using the `after` query param must be added (see the comment in `route.js`).

### Content that mirrors the bot

The site has no data source for bot features; everything is hardcoded and must be updated by hand when `rubik-bot` changes:

- Command reference: `commands` array in `src/app/commands/page.js`. The example usages must use the option names in `app/endpoints/command` in `cube-crafter-golang`, which aren't always the obvious ones (`/stopwatch` takes `arg`, not `puzzle`)
- Supported puzzles: `PUZZLES` in `src/app/commands/page.js`, and the `/scramble` text in `ROW_FEATURES`. They mirror `infos` in `app/domain/puzzle/puzzle.go` in `cube-crafter-golang`. The puzzles `/solve` works with are in both files too, and mirror `HasSolver` in the same `puzzle.go`
- Homepage feature rows: `ROW_FEATURES` in `src/components/FeaturesGrid.jsx`
- Sample bot replies (homepage rows and features carousel): `src/components/DiscordReplies.jsx`. Wording, colors and buttons copy `app/endpoints/embed`, and `timer.go` and `train.go` in `app/endpoints/component`, in `cube-crafter-golang`. Each scramble and its sticker letters must match, the `/solve` solution must solve its scramble (the API's `/check` can tell), and the solves must match their Ao5/Ao12
- Features carousel: `src/components/FeatureCube.jsx`
- API documentation: the arrays and examples in `src/app/scramble-api/reference.js`, and the text in `page.js` beside it. These mirror the separate `cube-crafter-api` repo, not the bot: `PuzzleController.kt`, `Puzzle.kt`, `CubeNotation.kt`, `TrainerController.kt`, `AlgorithmSet.kt` and the limits in `deploy/lightsail/traefik/dynamic.yml`. The usual sticker colors aren't in the API: they come from `getDefaultColorScheme` in TNoodle's puzzle classes
- The bot's Discord client ID (`1197268536918278236`) is hardcoded in the invite links in `Hero.jsx`, `Navbar.jsx`, and `FeaturesGrid.jsx`, the top.gg vote link in `Hero.jsx`, and the `/invite` redirect in `next.config.mjs`.
- Command names like `/leaderboard` appear as bare strings in the RSC payload, and Googlebot crawls them as relative URLs, so Search Console may list them as "Not found (404)". That's expected and harmless; don't add routes or robots.txt rules for them. `/invite` is the exception, served by the redirect above.

### Component conventions

- `'use client'` is used only where interactivity or browser APIs require it (currently `ThemeProvider`, `ThemeToggle`, `Navbar`, `FeatureCube`, `ServerCount`, `FeatureRequestForm`, `Hero`, `ScrambleDemo`, `TrainerDemo`, `DemoResult`, `ApiMenu`, `SectionLink`, `CopyButton`). Keep it off by default.
- Icons are individual JSX components in `src/components/icons/`, not an icon font or external lib.
- Styling: per-component plain `.css` files in `src/styles/`, imported directly by the component or page. These are **global** stylesheets, not CSS Modules, so class names are prefixed per component to avoid collisions (e.g. `fg-` for FeaturesGrid, `fr-` for FeatureRequest, `sa-` for ScrambleApi). Follow that pattern for new components. No Tailwind.
- `styled-components` and `react-router-dom` are in `package.json` but unused; don't introduce them (routing is the App Router's `next/link`).

## Code style (from GEMINI.md)

- Follow existing style; keep code Next.js-compatible.
- Preserve in-place comments: do not delete them.
- When adding a dependency, state the reason.

## Related

- Bot source: https://github.com/timmy0402/rubik-bot
