# Socks website

The download page for [Socks](https://github.com/ShawnEvans77/Socks), the app that fills in the Brooklyn College timesheet PDF.

The page asks the GitHub API for the latest Socks release and shows its version, date, file sizes and what's new. The download buttons use the files from that release. If GitHub doesn't answer, they use the `releases/latest/download` links, which GitHub always points at the newest files.

## Run it

```sh
npm install
npm run dev
npm run build
```

`npm run build` puts the finished site in `dist`.

The screenshots in `public/shots` come from `docs/screenshots` in the Socks repo. `sheet.webp` is a PDF that Socks made for its sample person, Ada Lovelace. The time box on the home page uses a copy of the app's `time.ts`, so keep the two the same.

## Hosting

The site is set up for Vercel in `vercel.json`. The build writes the app three times: `index.html`, `download.html` for `/download`, and `404.html`, which Vercel serves with a 404 status for any other address. Files in `assets` are cached for a year.

Link previews use full addresses. The build takes them from `SITE_URL` if it is set, then from Vercel's production domain, and otherwise uses `https://socks-download.vercel.app`.

## Link preview picture

`public/og.png` is drawn by `src/og.tsx`. To change it, edit that file, keep `npm run dev` running, and run `npm run og` in another terminal. It needs Google Chrome.
