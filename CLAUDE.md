# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The marketing and download site for [Socks](https://github.com/ShawnEvans77/Socks), the app that fills in the Brooklyn College timesheet PDF. Vite + React 19 + TypeScript, Tailwind CSS v4 (through `@tailwindcss/vite`), `motion` for animation, `react-router` for the two routes. Hosted on Vercel.

## Commands

```sh
npm run dev       # Vite dev server (the preview config in .claude/launch.json pins port 5180)
npm run build     # tsc -b type check, then vite build into dist/
npm run lint      # oxlint (config in .oxlintrc.json)
npm run preview   # serve dist/
npm run og        # redraw public/og.png with headless Chrome; needs `npm run dev` on port 5180
```

There is no test runner in this repo. `npm run build` is the type check.

## Architecture

- `src/main.tsx` sets up the router: `/` is `pages/Home.tsx`, `/download` is `pages/Download.tsx`, and any other path falls back to Home. Everything sits inside `components/Layout.tsx` and a `MotionConfig` with `reducedMotion="user"`.
- `src/lib/release.ts` reads the latest Socks release from the GitHub API (`useLatestRelease`). It makes at most one request per visit, caches the answer in `sessionStorage` for ten minutes because unauthenticated GitHub allows 60 requests an hour, and parses the "## What's new in X" sections of the release notes (`changes`). Download buttons must still work when the API fails: they fall back to `latestUrl()`, the `releases/latest/download/<file>` links. The only assets handled are `SocksSetup.exe` and `Socks.zip`.
- `src/lib/time.ts` is a copy of `time.ts` from the Socks app, used by the time box on the home page. Keep it the same as the app's copy; fix it there and copy it over rather than changing it only here.
- `src/lib/period.ts` hard-codes the pay periods that ship with Socks (#22 of 2026 to #4 of 2027, 14 days each). Update `FIRST` and `COUNT` when Socks ships new periods.
- `og/index.html` + `src/og.tsx` is a second entry point that only exists to draw the 1200x630 link preview picture. `npm run og` screenshots `http://localhost:5180/og/` into `public/og.png`.

## Hosting details

- `index.html` uses `%SITE_URL%` placeholders for canonical and Open Graph links. A small plugin in `vite.config.ts` replaces them at build time with `SITE_URL`, else `https://$VERCEL_PROJECT_PRODUCTION_URL`, else `https://socks-download.vercel.app`.
- `vercel.json` rewrites every path to `index.html` (so `/download` works on refresh) and caches `/assets/*` for a year.

## Assets

The screenshots in `public/shots` come from `docs/screenshots` in the Socks repo; refresh them from there instead of making new ones here.
