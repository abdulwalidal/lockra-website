# Lockra website

Marketing site, changelog and privacy policy for [Lockra](https://github.com/abdulwalidal/lockra), a privacy-first app lock for Android. Built with [Astro](https://astro.build), deployed on Vercel.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321/lockra
npm run build    # production build into dist/
```

## Keeping it in sync with the app

Content lives in `src/data/`, so most updates are a one-file edit:

| To change… | Edit |
| --- | --- |
| Features on the home page (and Free / Premium / Coming soon tags) | `src/data/features.ts` |
| Release notes on /changelog | `src/data/changelog.ts` |
| Version, Play Store link, support email | `src/data/site.ts` |
| Privacy policy | `src/pages/privacy-policy.md` |

## Deploy (Vercel)

1. vercel.com → **Add New… → Project** → import `lockra-website` from GitHub.
2. Vercel detects Astro automatically; keep the defaults and click **Deploy**.
3. Every push to `main` redeploys the site.

## Before launch

- [ ] Add the Play Store link in `src/data/site.ts`
- [x] Support email: support@awstudios.dev (Cloudflare Email Routing)
- [x] Address: awstudios.dev/lockra (`base` in `astro.config.mjs`; `/` redirects there via `vercel.json` until a studio homepage exists)
