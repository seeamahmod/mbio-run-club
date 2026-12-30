# Mbio Run Club

Website for Mbio Run Club, a free community running club in Nairobi, built from the Mbio Figma design. It is a concept: not a real club, and the people, runs, dates, prices and numbers are invented.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger) · Lenis smooth scroll · Nucleo icons

## Motion

- Dawn: the hero photo starts dark and cool and warms up within the first second. The closing panel answers with the sun coming up over the city
- Cadence: four dots run beside each other above the pace groups, each at its group's true relative pace. The first three wait at the end until the last one is in, then the line closes
- Footfall: the big footer letters land one after another, left, right, left, right
- Count-up, growing bars, a route that draws itself, a ticker and gentle photo zoom taken from the Figma layer names
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/runs` · `/runs/:slug` · `/pace-groups` · `/pace-groups/:slug` · `/pace-finder` · `/training` · `/membership` · `/join` · `/captains` · `/captains/:slug` · `/stories` · `/stories/:slug` · `/races` · `/races/:slug` · `/volunteer` · `/shop` · `/shop/:slug` · `/basket` · `/app` · `/first-run` · `/safety` · `/faq` · `/contact` · `/privacy` · `/terms`

## Good to know

- Forms check what you type and then answer on the page. Nothing is sent or stored. Only the shop basket is kept, in the browser's own storage.
- The twelve week plan lives in `src/data/training.ts`. The chart, the table and the texts count their totals from the same four days.
- The pace finder uses Riegel's formula plus 18 percent for talking pace. The sums are in `src/lib/pace.ts`.
- Karura Forest, the Nairobi Arboretum, Ngong Road Forest, the Ngong Hills and Nyayo stadium are real places. Opening hours and fees are described in general words, checked in December 2026.
- Photos come from the Figma design and from [Lummi](https://www.lummi.ai) (anannceestock, thesuhaspal, lebea, Clemara Studio, Pablo Stanley, hest, amino, mcbstudio26, viridianagdz, Mikiwa, binksdesign, mick.santapaga, schwartzs2001, Néstor Díaz). The mbio wordmark on the kit photos was added for this site.

## Scripts

```bash
npm install
npm run dev
npm run build
npm run optimize:images  # smaller copies and the size list for the photos
```

## License

MIT © 2026 Seeam Ahmod
