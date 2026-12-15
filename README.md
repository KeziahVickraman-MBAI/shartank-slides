# Synthetic Shark Tank: interactive deck

Class presentation for **MGMT6114 Creative Idea Generation with AI**, packaged as an interactive web deck.
It is the same 15 slides as `reference/deck.html` and `reference/reference.pdf`, with the same wording, order, colours, fonts and artwork. Only navigation and a few interactive touches were added.

Built with Next.js (App Router) and TypeScript as a fully static export. There is no backend.

## Run locally

```bash
npm i && npm run dev
```

Open http://localhost:3000. To try the production build instead, run `npm run build && npm start`, which serves `./out`.

## Deploy

```bash
vercel --prod
```

No configuration is needed. Vercel detects Next.js, runs `next build` and serves the static export. If you don't have the CLI yet, install it with `npm i -g vercel`. The first run asks you to log in and link the project.

## Presenting

| Action | Keys / control |
| --- | --- |
| Next / previous | `→` `←`, `PageDown` `PageUp`, `Space` (`Shift+Space` goes back), swipe on touch screens, ◀ ▶ in the footer bar (it appears when you move the pointer to the bottom edge, or Tab to it) |
| Cover | `Home` or **⤒ Start** |
| Last slide (A5) | `End` |
| Appendix A1 | `A` or **Appendix →** |
| Full screen | `F` or **Full screen** (`Esc` to leave) |
| Print / PDF | **Print / PDF**: one 1280×720 landscape page per slide, animations in their final state |

- **Link to a slide:** every slide has its own URL hash, `#1` to `#15`. For example, `/#6` is The process. Refreshing keeps you on the current slide.
- **Clickable navigation:** every line of the Contents slide is clickable. The Thank-you line jumps to A1 and the Conclusion note jumps to A4. Each appendix slide has "← Back to the presentation", which returns to the last main slide you visited.
- **Animations:** each one plays when its slide opens. Slides 02 (Inside each diamond) and 04 (The process) have a **↻ Replay** button.
- **Reduced motion:** with *prefers-reduced-motion* turned on, every slide appears in its final state with no motion.

## Project layout

```
app/
  deck.css         Slide design: copied verbatim from reference/deck.html (do not edit)
  globals.css      Deck shell: stage scaling, controls, transitions, interactions, print
  layout.tsx, page.tsx
components/
  deck/            Deck controller (navigation, URL hash, keys, scaling, full screen)
  slides/          Slide01.tsx … Slide15.tsx, one component per slide, plus shared bits
public/            fonts/ (Fraunces, Figtree, Caveat) and assets/ (Shark images)
reference/         Original deck.html and the reference PDF (the source of truth)
scripts/           Porting and QA scripts (below)
```

Each slide is a fixed 1280×720 stage. It is scaled to fit the window and keeps its aspect ratio; the space around it continues the slide's own background, so there is no border.

## Quality checks

The slide components were generated from `reference/deck.html` by `scripts/convert.mjs` and then had the interactions added by hand. To re-run the checks, build first, then:

```bash
npx playwright install chromium   # once: browser for the checks
npm run build
npm run qa:serve            # in a second terminal: serves ./out on :4310
npm run qa:baseline         # once: screenshots the original deck.html
npm run qa
```

`npm run qa` runs these checks:

1. **Pixel diff:** each slide is compared against the original `deck.html` at 1:1 scale, in its final state (`qa/diff-app/`). Slides with orphaned words were deliberately rebalanced (`text-wrap: balance` in `app/globals.css`), so those slides differ by a few percent; the others match to within 0.03%.
2. **Wording:** each slide's text must be identical to the original.
3. **Interactions:** keys, footer bar, URL hash and refresh, links, every interactive touch, and printing to a 15-page PDF.
4. **Layout audit:** checks for text that overflows or leaves its card. It runs on both the original and the app, so the two can be compared.
5. **Accessibility:** axe-core on all 15 slides.
