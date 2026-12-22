# CLAUDE.md — danieljpuusitalo personal site

Personal website of Daniel Uusitalo — venture capitalist at 4impact capital, The Hague (Investor; leads Nordic sourcing; writes publicly). Hand-written static site, currently v0.17.0. Hosted on GitHub Pages, served at the custom domain **https://danieluusitalo.com/** (the `danieljpuusitalo.github.io/danieljpuusitalo/` URL now 301-redirects here).

## Positioning — non-negotiables

Identity-facing copy leads **person-first**, not employer-first.

- **Role word is "Investor" or "venture capitalist". Never "Associate"** — anywhere, including this file, the README, and commit messages.
- Name form is **"Daniel Uusitalo"**. "Daniel J.P. Uusitalo" is an alias only (Wikidata), never a display name.
- 4impact references are otherwise kept light and factual: the WORK-panel fund-specs card, `worksFor` in schema, the CV role entry, contact/footer. Helen Ventures is a **past** role — never present-tense.

  **Amended 2026-09-18 (Daniel approved the new bio explicitly).** v0.4.x/v0.5.0 deliberately stripped "4impact capital" *out* of the descriptions to read person-first. The employer is now back, but only in the predicate of the canonical bio. Person-first is unchanged as a rule: Daniel is still the grammatical subject and the page is still about him, not the fund. The reason for the reversal is entity resolution, not positioning. `worksFor` is structured data and structured data is not what gets excerpted, so with no employer in any readable prose there was no name-to-organisation triple on the site at all. Do not extend this into employer-led copy anywhere else.
- **Canonical bio — reuse VERBATIM, do not paraphrase.** It must stay byte-identical across `index.html` (meta/OG/Twitter/JSON-LD `Person.description` **and the visible lead paragraph of the BIO panel**), `press-kit.html`, `writing.html`, `README.md`, `llms.txt`, Gravatar, and every third-party profile:

  > Daniel Uusitalo is a venture capitalist at 4impact capital, where he invests in early-stage European software companies across the Nordics, DACH and Benelux. Born in Finland and based in The Hague, he is a Climate Reality Leader and writes about start-ups, artificial intelligence and climate tech.

  Note the exact forms: "start-ups" hyphenated, "writes about" (not "writing about"), and the opening semantic triple **"Daniel Uusitalo is a venture capitalist at 4impact capital"** — subject, predicate, organisation, in the first clause. Keep all three.

  **Why byte-identity matters, corrected 2026-09-18.** The old rule here said "Google fuses person descriptions from multiple sources". That is **not** how it works and the claim traces to a single unsourced sentence. Google **selects one source** and excerpts it, which it confirms in its own docs by telling you to "contact the source of the information" rather than offering an edit field. Consistency still decides the outcome, but the mechanism is *which source wins*, not *how the blend comes out*. Right rule, wrong reason: do not relax it.

  **Third person is a requirement, not a style preference.** A knowledge-panel description is always third person, so first-person prose cannot be selected as a source at all. The BIO panel's lead paragraph was first person until 2026-09-18, which made the site's most authoritative page unusable as a source. Paragraphs after the lead stay in his voice; the lead does not.

## Architecture — non-negotiables

- **One file — a preference, not a commandment.** Everything lives in `index.html`: CSS, HTML, JS, data. No frameworks, no bundler, no npm. External dependencies at runtime: Google Fonts (Inter Tight + JetBrains Mono), GoatCounter analytics, and the public GitHub API for the commit log and the live project cards.

  **Daniel's own framing (2026-09-08): "the one file no build step thing is more of a marketing gimmick as part of this website — it is not a hard rule if it makes sense to improve the website in ways the principle does not align with, as long as the website continues to be easy to maintain and add to."** So the real test is **maintainability, not purity**. Don't refuse a genuine improvement to protect the slogan; do refuse anything that makes adding an article, event or project harder than editing an array. React, Tailwind and a full SSG remain off the table unless Daniel asks — those fail the maintainability test, not the slogan test.
- **`tools/` holds hand-run maintenance scripts, not a build pipeline.** Six generators, all zero-dependency, all sharing `tools/lib.mjs`, all supporting `--check`:

  | Script | Reads | Writes |
  |---|---|---|
  | `build-writing.mjs` | `WRITING` | `writing.html` |
  | `build-gallery.mjs` | `EVENTS` | `gallery.html` + `sitemap.xml` + the `GEN:PHOTODIMS` photo sizes inside `index.html` |
  | `build-projects.mjs` | `BUILDS` | the static mirror inside `index.html`'s `#builds-grid` |
  | `build-contributions.mjs` | github.com/users/:u/contributions (network) | the contribution card inside `index.html`'s `#gh-card` |
  | `build-css.mjs` | `tools/base.css` | the `GEN:BASECSS` style block in all seven pages (index gets the whole file; the six others get everything above the `END TOKENS` line: the tokens, the wire row and the shared base) |
  | `build-sitemap.mjs` | the six pages in `sitemap.xml` | the `<lastmod>` dates in `sitemap.xml` + `tools/sitemap-dates.json` |

  `build-sitemap.mjs` (added in v0.15.5) **runs last, after the others.** It fingerprints each page's text, links, images, title, description and JSON-LD, plus the `WRITING`, `EVENTS` and `BUILDS` arrays for the homepage, and moves a page's `<lastmod>` to today only when that fingerprint moves. Styles, scripts, icons, the version strings and the heatmap do not count. Never type a `<lastmod>` by hand: Google ignores the dates once they prove unreliable, and hand-typed ones had gone stale on three of the four pages.

  `build-css.mjs` (added in v0.14) is pure like the first three, and its `--check` demands byte equality the same way.

  The first three are pure: same input, same output, so `--check` demands byte equality. `build-contributions.mjs` reads a live third-party page that changes every time Daniel commits, so byte equality would fail daily and train you to ignore it. Its `--check` is offline and validates structure and age instead (missing markers, malformed grid, snapshot older than 90 days). Only the re-snapshot path touches the network.

  Because the first three demand byte equality, **line endings are load-bearing**, and `.gitattributes` pins every text file to LF on checkout. Do not remove it. Without it, Windows checks `index.html` out as CRLF while the generators join their markup with LF, and `build-projects.mjs --check` reports drift on a clean tree with nothing to fix — a check that fails when it should pass is worse than no check, because the next person learns to run it and shrug. CI runs on Linux and never saw it, so the local check was the one lying. Found and fixed 2026-09-19.

  The site still deploys as plain static files with nothing to compile. Don't add a `package.json` or a watcher — the value is that a human runs one command and can read the diff. **Run all six `--check`s before calling any content change done.**

  ⚠️ **GitHub disables a scheduled workflow after 60 days without repository activity, and the job's own bot commits do not count** — only a human push does. GitHub emails before it happens. If the card ever goes quiet for weeks, check the Actions tab for a disabled schedule before assuming the script broke; the fix is the "Enable workflow" button, and any real commit resets the clock. For this repo it is mostly theoretical, since 60 untouched days would make the whole site stale anyway.

  **The one automated exception, added 2026-09-19 at Daniel's request:** `.github/workflows/contributions.yml` runs `build-contributions.mjs` on a schedule and commits the result. It earns the exception because it is the only generator whose input is not in the repo — writing, gallery and projects are pure functions of arrays a human edits, so a human should run them and read the diff, and that rule is unchanged for all three. The heatmap's input is Daniel's own activity, which moves without anyone touching a file, so leaving it to memory guarantees a stale card. **Don't generalise this into a build pipeline.** If you are about to automate a generator whose input lives in `index.html`, the answer is no.
- **Client-rendered panels need static mirrors.** Every dynamic section renders inside two nested `display:none` containers, so a crawler that doesn't execute JS sees nothing. Googlebot renders JS; the OpenAI, Anthropic and Perplexity crawlers do not. Four surfaces are therefore mirrored: writing → `writing.html`, events/photos → `gallery.html`, projects → generated HTML inside `#builds-grid` that the renderer overwrites on load, and the contribution heatmap → generated HTML inside `#gh-card`, which since v0.12.0 has no client render at all. The commit-log feedbox is the one that is still JS-only, by design: it is a live log, not content. **If you add another client-rendered content section, it needs a mirror too** — otherwise it is invisible to everything except Google.
- **Companion pages (four):** `writing.html` (generated writing archive), `press-kit.html` (headshot downloads, bios, speaking topics), `gallery.html` (photo archive), `404.html` (custom error page). All four share the same design language and favicon, and since v0.14 the same base CSS as the index: top bar, page title, 12-column grid, footer, skip link and photo treatment. A rule two pages need goes in `tools/base.css` above the cut; a companion page's own `<style>` is for what is particular to it.
- **Language pages (two):** `fi/index.html` and `sv/index.html`, short hand-written profiles in Finnish and Swedish. They reuse the homepage's Person `@id`, share one `<style>` (change both together), and are linked from the EN / FI / SV row in the homepage footer and by `hreflang` in all three heads; `check-entity.mjs` fails if those stop matching. When the English bio changes, change these too. In Finnish, never inflect an English name: write "4impact capital -nimisessä rahastossa", not "4impact capitalissa".
- **Strictly black & white.** All colors come from the CSS tokens in `tools/base.css` (`--bg #0a0a0a`, `--fg #f4f4f1`, `--text`, `--dim`, `--faint`, `--line`, `--line-strong`, `--card`). Never add a hue. Photos are forced to B/W via CSS filters — never bypass this.
- **Design tokens live in `tools/base.css`, not in the pages.** Edit that file, then run `node tools/build-css.mjs` to copy it into each page's `GEN:BASECSS` block; never hand-edit inside that block. Type, spacing, tracking, line-height, z-index and motion all come from tokens: use the `--t-*` sizes, the `--s1`..`--s8` spacing steps (4/8/12/16/24/32/48/72) and `--tr-*` / `--lh-*`, and add a token before adding a new literal.
- **11px (`--t-cap`) is a hard floor for text, on every page, at every breakpoint and in print.** Nothing renders smaller. If something feels like it wants 9 or 10px, it wants less text or more letter-spacing, not a smaller size.
- **Content is data.** Dynamic sections render from JS arrays in the `DATA` block at the bottom of `index.html`: `WRITING`, `EVENTS`, `BUILDS`, `BUILDS_OVERRIDES`, `EVENT_CHECKLIST`, `DEMO_COMMITS`, plus `CFG`. Editing content means editing an array, not markup. Keep it that way.

  **There is no `PHOTOS` array any more** (removed 2026-09-12). Every event photograph is declared once, in that event's `pics[]`, and three derived lists fall out of it — don't reintroduce a second hand-maintained photo list:

  | Derived | What it is |
  |---|---|
  | `EVENTS_SORTED` | `EVENTS` newest first, by `dkey(k)` |
  | `ARCHIVE` | every pic of every non-archived event, flattened, newest first. `gallery.html` is its static mirror. |
  | `SHEET` | one frame per event, automatic: its `sheet:true` pics if it marks any, else its lead photo. Event-level `sheet:false` keeps it out. The 35mm contact strip on the bio tab |
- **Everything below the `ENGINE` comment is logic** — safe to refactor, but keep it dependency-free vanilla JS.

## File inventory

| File | Purpose |
|------|---------|
| `index.html` | The entire site: CSS + HTML + JS + data. The projects cards inside `#builds-grid` are **generated** — do not hand-edit inside the `<!-- GEN:BUILDS -->` markers |
| `writing.html` | Crawlable writing archive — **generated** from `WRITING`, do not hand-edit inside the `<!-- GEN:… -->` markers |
| `tools/lib.mjs` | Shared helpers for the generators: `readArray`, `dkey`, `esc`, `isoDate`, `jpegSize`, `splice`, `die`. No deps. |
| `tools/build-writing.mjs` | Regenerates `writing.html` from `WRITING`. Run by hand, not a build step. Zero deps. |
| `tools/build-gallery.mjs` | Regenerates `gallery.html` + `sitemap.xml`'s image block from `EVENTS`, plus the `GEN:PHOTODIMS` block in `index.html`: each event photo's real pixel size, read from the file, which the engine puts on the `<img>`s it renders as `width`/`height`. Validates hard: missing fields, malformed `k`, duplicate slugs, stub alts, missing files, **orphan photos**. |
| `tools/build-projects.mjs` | Regenerates the static projects mirror inside `index.html` from `BUILDS`. |
| `tools/build-contributions.mjs` | Re-snapshots the GitHub contribution heatmap into `index.html`'s `#gh-card`. The only generator that hits the network. Validates GitHub's headline total against its own per-day sum, then reconciles each day against the commits API and takes the higher of the two. Refuses to write a number it cannot reconcile. |
| `tools/build-sitemap.mjs` | Keeps each `<lastmod>` in `sitemap.xml` equal to the day that page's content last changed. Run it last. |
| `tools/sitemap-dates.json` | The fingerprint and date behind each `<lastmod>`. **Generated**, do not hand-edit. |
| `favicon.ico`, `favicon.png` | The site icon at 16/32/48 and 192px, linked from all seven pages. Real files, not a `data:` SVG: Google's favicon docs do not list SVG, and search showed a generic globe while the icon was one. Keep the URLs stable. |
| `press-kit.html` | Standalone press kit page (linked from footer) |
| `404.html` | Custom 404 page |
| `og.png` | Open Graph image (1200×630) of the homepage and the 404 page |
| `og/*.jpg` | One share image per companion and language page, drawn from `tools/og-cards.html` (how to redraw one is in its header). Outside `photos/` so the orphan check ignores them |
| `tools/og-cards.html` | Template for the images in `og/`. Not a page of the site: `noindex`, linked from nowhere |
| `llms.txt` | Plain-text guide to the site for AI crawlers. Hand-written; opens with the canonical bio, verbatim. Lists pages, not articles, so it does not go stale |
| `tools/indexnow.mjs` | Tells Bing and the other IndexNow engines which pages changed. Run by hand after a push that moves a `<lastmod>` is live |
| `a97ac9056ab4896a5e1a17ecb332cc66.txt` | IndexNow key. Public by design; do not rename or delete |
| `README.md` | Shown on Daniel's GitHub profile, so it is about him, not the code. Opens with the canonical bio, verbatim |
| `docs/SITE.md` | How the site works, for a reader of the repo |
| `photos/` | All images — local, compressed, lazy-loaded except the bio portrait and the first two gallery images, which load eagerly |
| `photos/portrait.jpg` | Color headshot |
| `photos/portrait-bw.jpg` | B/W headshot derivative (grayscale + contrast 1.2) |
| `gallery.html` | Photo archive — **generated** from `EVENTS`. The most complete surface on the site: every frame, including ones no event card shows. |
| `sitemap.xml` | Sitemap for crawlers (referenced by robots.txt) |
| `robots.txt` | Crawler directives + sitemap pointer |
| `.nojekyll` | Prevents GitHub Pages Jekyll processing |
| `CNAME` | Custom-domain pointer for GitHub Pages (`danieluusitalo.com`) |
| `.gitignore` | Backstop only. The real protection is that private docs live outside this repo — see below. |

## Private working docs — NOT in this repo

**This repo is PUBLIC.** Personal working notes — anything not about the website itself — live in **`../danieljpuusitalo-private/`** (i.e. `~/danieljpuusitalo-private/`), outside the repo entirely. That folder has its own README indexing them.

**Why outside rather than ignored (moved 2026-09-08):** they previously sat *inside* this repo protected only by an **untracked** `.gitignore` — so one `git add -A`, or a fresh clone where that file did not exist, would have published them. Committing that `.gitignore` was not a fix either: it had to *name* each file, and the names are themselves the disclosure. Do not move them back, and do not list them in `.gitignore`.

**The same rule applies to commit messages, changelog entries and this file.** A commit message is exactly as public as a tracked file, and it cannot be edited later without rewriting history. Describe *what changed in the site*; never describe the contents of the private folder.

## Design language (retain in every change)

Norrsken-adjacent editorial black/white, deliberately NOT a terminal/OS persona (an earlier draft drifted too close to komulainen.org, do not reintroduce boot sequences, `~$` prompts, `cat`/`grep` labels, or "cold DM" jokes):

- **Tokens, not literals.** Everything below is built from the `tools/base.css` tokens (see Architecture rules): `--t-cap` 11px up to `--t-hero` for type, `--s1`..`--s8` for spacing, `--tap` 44px for touch targets, `--wrap` 1280px for the content width, `--topbar-h` / `--tabbar-h` for the two sticky bars, `--z-*` for stacking, `--dur-*` / `--ease-*` for motion. `body.negative` redefines the same names, so a rule written against tokens works in both modes with no extra selector.
- **Three breakpoints, written as literals** (custom properties cannot sit in a media query): **560** phone, **860** tablet, **1100** wide (the topbar telemetry goes below it). Don't add a fourth without a reason. Two breakpoints are also tested in the script with `matchMedia`, so CSS and script must move together: 860 (the route map's crop) and 560 (the route map's phone composition). The 560 tab bar change (static, not sticky) needs no `matchMedia`: `settleUnderBar` measures the bar and the topbar directly.
- **One 12-column grid.** `.hero`, `.bio-grid` and `.cols` are `repeat(12,minmax(0,1fr))` with a `--s5` gutter, inside `--wrap`; their children span the full width unless placed. Panel layouts (the WORK lead, tracks, record, LIBRARY) use the same 12 columns and the same 1 / 7 origins, so edges line up from section to section. Place things on the grid rather than adding a one-off flex row or a fixed width.
- **One of each component.** There is one pill (`.tab,.stab,.fbtn,.chip,#lb button`), one tag (`.photo .tag,.ptags span`), one writing row (`.wrow`, shared with `writing.html`), one section label (`.plabel`), one page title (`.page-title`, the hero h1 treatment), one lead paragraph (`.lede`: 6 columns, 9 at ≤860, full at ≤560) and one fact sheet (mono caption over value: the BIO `.facts`, the WORK `.fund-facts`). A new control or label reuses one of these; it does not get its own border, size or tracking.
- Section labels: mono, bracketed — `[ FILE 01 / BIO ]`, `[ INDEX / RECORD ]`.
- Status glyphs: `■ current` / `□ archive` (not ●/○).
- Photos: auto-B/W + vignette + viewfinder corner brackets + halftone screen that clears on hover; click opens the lightbox (prev/next, arrow keys). The filter, vignette, halftone and brackets are shared base CSS, so gallery frames get them too. Print turns the filters off.
- **The hero sits on the grid:** one caption row (`.meta`: the version on the left, the NOW rotator on the right), the name, the `.lede`, then a full-bleed ticker. The tab bar comes after the hero, spans the full width and sticks under the topbar (`.tabbar`, `top: var(--topbar-h)`). At 560 and below it stays in the same place in the flow but is `position: static`: it scrolls away with the page and never follows the reader (Daniel rejected both a sticky and a bottom-pinned phone bar; v0.15.0 pinned it to the bottom and v0.15.1 took that back). The phone cells keep the desktop row, numeral then name, centred at `--t-cap`, at the default `--tabbar-h`; "03 LIBRARY" fits a cell at 360 wide. The tablist role is on the inner `.tabs` div, not on the `<nav>`.
- Camera-flash intro (once per session). Keys: `[1][2][3]` tabs, `[G]` grid, `[F]` re-fire flash, `[D]` negative-film mode. The footer `[D]` is a real button (`#neg-toggle`, `aria-pressed`) that calls the same toggle as the key.
- Hover state everywhere: invert to white bg / black text.
- Big type: Inter Tight 800/900 uppercase, tight tracking, `.hollow` = outlined text (filled with `--bg`, stroke painted under the fill so the variable font's contour overlaps don't show). Uppercase-heavy is reserved for the hero name and the `.bigline` headlines; card titles, roles, fact values and event names are sentence case at 600–800 (polish pass 2026-10). Hero name stays modest in size — Daniel vetoed the oversized version. Headlines carry `.reveal.dev` and fade in place, with no blur and no rise. Reveal transitions name `opacity` and `transform` only, never `all`.
- `.reveal` hides content only under `html.js`, which an inline script at the top of `<body>` sets and the boot check removes if the main script did not finish. A broken script must degrade to a visible static page, never a blank one. The full contract is under "Resilience" below.
- Grain overlay (a static texture, never animated) + ticker (auto-generated from `WRITING` top 6 headlines — never hardcode ticker text). The ticker is the one looping marquee; it pauses on hover and while scrolled out of view.
- **Route map labels** are SVG text, so they scale with the map. The script crops the map at ≤860 and sets `--clbl` so they render at 11px on screen. At ≤560 it goes further and recomposes the map (`ROUTE_PHONE`, next to `routeCrop`): a taller viewBox (`826 -30 500 368`, about 230 to 250px high on a phone), new dot and label positions with the Finnish cluster spread out, its own route path, New York pinned to the left edge with an arrowhead pointing off the frame, the `svg.phone` class, and no vignette mask on the land. The markup keeps the full map and the script restores it above 560. The phone positions are schematic, not geographic; if you move one, re-check that no label meets another label, another dot or the frame. Without the script there is no crop: above 1100 they get a fixed 14 map units, which clears the floor, and at 1100 and below they are hidden (dots and route stay). New York sits off the 561 to 860 crop by design.
- **Print** is dark on white on every page. The shared `@media print` block in `tools/base.css` resets the colour tokens to paper values, hides the grain, topbar, skip link and photo overlays, and drops the photo filters; the index has its own print block on top (every panel open, no fixed bars, no tab bar, no filter chips). Anything new that is fixed, decorative or filtered needs a line there.

## Interaction layer — the "flash field"

- `#field` canvas: full-page halftone dot grid; on a fine pointer the cursor is a flash beam (dots brighten/grow within ~240px). ~2k dots. There is no idle animation loop: the field is drawn once, then redrawn only while the pointer moves (at most one frame per rAF, none once it stops), on resize and on the `negtoggle` event. Touch screens get the still field, with no beam.
- Native cursor everywhere; no rule sets `cursor:none`. The one exception is `#reticle`, a dashed square drawn around the native cursor while it is over a photograph (bio and event photos, contact sheet frames, the lightbox image), on `pointer: fine` only and never under reduced motion. Photos keep `zoom-in` as their native cursor.
- `#shutter`: a ~150ms line across the viewport after a tab change. The panel swaps first and at once; the line is decoration and never delays, queues or blocks a switch, so rapid switches and `hashchange` always end on the last tab asked for. None under reduced motion.
- The commit feed renders once, in full. Nothing types into it.
- `#exp` + `EXP` readout: scroll progress as exposure. `D187 · W28` day/week counter in topbar.
- NOW rotator: `CFG.NOW` array, shutter-blink swap every ~3.2s.
- Negative mode: `body.negative` swaps the token values (light bg, dark fg) and double-inverts photos into film negatives. Never implement it via `filter: invert()` on body/html — that breaks position:fixed anchoring.
- ALL motion respects `prefers-reduced-motion` (static dot field, no photo reticle, no tab shutter, no rotator, no ticker, no smooth scroll, no Den Haag ping). Keep that guarantee for anything new — which is why animation is CSS, never SMIL: reduced motion cannot stop a SMIL `<animate>`.

### Motion budget

What still moves: the flash intro, the dot field under the pointer, the photo reticle, the ~150ms tab shutter, panel and headline fade-ins, writing rows easing in, the ticker, the NOW rotator and the Den Haag ping. Those last three are the only loops. That is the whole budget.

**Removed in v0.14, and not to be reintroduced without asking Daniel:** the name marquee above the footer (`.strip`), the ghost panel numerals (`.pnum-bg`), the cursor-following glow on cards (`.spot`), magnetic tabs, the custom cursor (`#cur` / `#curR`), the full-screen shutter-bar wipe between tabs (`#wipe`), animated grain, the typed-out commit feed, blur on headline reveals, and the idle animation loop on the dot field.

### Resilience: the `html.js` / `booted` contract

- The inline script at the top of `<body>` adds `html.js`. Its `error` listener only removes `#flash`; it never removes `js`. An error event cannot tell the page's own errors from those of scripts the browser injects (Chrome on iOS does), and letting any of them unfold the page is the suspected cause of a phone showing every panel open with no tab bar (changed in v0.15.0; a WebKit iPhone emulation did not reproduce it, so the cause is unconfirmed).
- The decision is a positive check instead: a small boot-check script directly after the main script drops `js` and `#flash` unless `html.booted` is set. A syntax error or an uncaught top-level throw in the main script means it never reached its last line, so the page unfolds; nothing else can trip it.
- Every hidden start state is gated on `html.js`: closed panels, `.reveal`, `.wrow:not(.on)`, the intro flash. Without it, `.tabbar` is hidden and every panel is open. Never write a rule that hides content without that gate.
- Each feature block in the engine runs through `safely(fn, unfold)`. A throw is logged and the next block still runs; a block the layout depends on (tab routers, scroll reveal) passes `unfold`, which drops `js` so the page shows everything open.
- The last statement of the engine adds `html.booted`, which is what the boot check looks for. Keep it last. Errors after that (a lightbox click, a resize) never unfold the page.
- The companion pages never set `html.js`, so nothing in the shared base may start hidden.

### Tabs, the sticky bar and the lightbox

- `go(id)` activates the panel first, then `settleUnderBar(panel)`: if the new panel's top is above the lower of the bar's bottom and the topbar's bottom, the page scrolls to put the panel just under that line. Above 560 that line is the stuck bar. At 560 and below the bar is static, so once it has scrolled away the line is the topbar; without that, a switch from deep in a panel would leave the reader deep inside the new one. A switch while the panel already starts below the line does not scroll. Tabs follow `hashchange`, so `#work` style deep links and the back button both work. Arrow keys, Home and End rove across the tabs.
- The lightbox makes everything behind it `inert` through `lbBehind()`, which is every child of `<body>` except `#lb`. It is derived from the DOM on purpose, so a new top-level band (the tab bar was one) is covered without touching the lightbox. Tab is trapped inside it and focus returns to the opener on close. Event cards get a separate `.ev-open` button outside the card link, so the lightbox opens from the keyboard.
- `FEATURED_BUILDS` (in the engine, next to the builds renderer) is how many of the first build cards are drawn wide. `build-projects.mjs` reads the same constant so the static mirror matches; change it in one place.
- The writing row on the index and on `writing.html` is one component: the CSS lives in the WIRE ROW section of `tools/base.css`, and `build-writing.mjs` emits the same four cells `renderWire()` renders (date, source, title, end cell; the index adds the type tag in the end cell). Change both sides together and run both checks.
- Event photos rendered by the script carry `width` / `height` from `PHOTO_DIMS`, which lives in the `GEN:PHOTODIMS` block that `build-gallery.mjs` writes from the image files. Never hand-edit it; adding a photo and re-running the gallery build is enough.

## Data conventions

### The EVENTS shape

Every event carries the fields three surfaces need. Required: `k`, `d`, `city`, `name`, `role`, `slug`, and a non-empty `pics`. `build-gallery.mjs` fails loudly on any of them, so a malformed entry can never reach the site.

| Field | Meaning |
|---|---|
| `k` | sort key, `"YYYY.MM"` or `"YYYY"` if the month is unknown. `dkey()` turns it into a number; year-only sorts below every dated month of that year. |
| `d` | the human date shown on the card (`"SEP 2026"`, `"2022–2023"`) |
| `slug` | the event's anchor in `gallery.html`, and therefore a **public URL**. URL-safe, unique, and not to be changed casually. |
| `pics[]` | every photograph of this event, best first: `src`, `alt`, optional `cap` / `note` / `pos` / `sheet` |
| `pos` | `object-position` for the crop, event-level; a pic-level `pos` overrides it. Portraits need one — the archive grid is 3:2. |
| `sheet` | event-level `sheet:false` keeps the event off the contact sheet. Without it, a new event's lead photo joins the strip by itself; pic-level `sheet:true` picks a different frame (or two). The lead frame's strip caption is the pic's `cap`, else `name, city` lowercased. |

Two rules the generator enforces that are worth knowing before you hit them:

- **`alt` describes what is VISIBLE in the frame**, in at least five words. An alt is a factual claim, not a keyword slot — only name him when he is actually identifiable.
- **No orphans in `photos/`.** Every JPEG must be referenced by a `pics[]` or listed in the script's `NON_EVENT` allowlist. An unreferenced photo in a public repo is either a forgotten entry or dead weight.

The archive anchor for a pic is `slug` for the first one and `slug-N` for the rest. The lightbox caption links to it, so a viewer can jump from any photo on the homepage to its archive entry.

### Other conventions

- **`archived:true`** on an EVENTS entry: renders the card with `□ ARCHIVE` badge instead of `■` active. Used for interviews and past appearances that should stay visible but marked as historical.
- **`feat:true`** on an EVENTS entry: renders a 2-column featured card (used for WEF).
- **`BUILDS_OVERRIDES`**: keyed by GitHub repo name. Editorial content (num, name, desc, tags) wins over API-generated cards. Special flags:
  - `skipApi:true` with editorial fields (e.g. HuurHel): card uses the override data, repo is skipped in API results.
  - `skipApi:true` without editorial fields (e.g. FloatNote-mac): repo is silently excluded from the builds grid entirely.
  - `url:` on an override: used instead of the GitHub repo URL (for product links on private repos).
- **`EVENT_CHECKLIST`**: upcoming events with `date` (YYYY-MM-DD) for auto-crossout logic — past dates get strikethrough styling. Optional `url` links the name. Rows are grouped into one foldable `<details>` pocket per year, derived from `date`; there is no year field to maintain. The pocket holding the next upcoming event opens by default, otherwise the newest year does, so adding the first 2027 event is all it takes to start the 2027 pocket.

## Common tasks

- **Add an article**: ONE edit, then one command.
  1. Prepend one object to `WRITING` in `index.html` (`d`, `src`, `type`, `title`, `url`; optional `note`, `lang`, `offline`). Newest first; index 0 gets the LATEST badge. Filter chips and ticker update automatically.
  2. Run `node tools/build-writing.mjs` to regenerate `writing.html`.

  **Do not add a `note` to a new entry by default** (Daniel, 2026-12-22). It shows only on `writing.html`, is not in the schema and carries no meaningful SEO value; quoted and interview rows already get their type printed automatically. Only some older rows have one. If notes are ever revisited, it is all or nothing: every entry gets one or none does. Until then leave the existing ones alone. `note` is still right for housekeeping facts such as `"German"`.

  `WRITING` is the **single source of truth** for both the homepage wire and the crawlable archive. Never hand-edit `writing.html`'s rows or JSON-LD — the generator overwrites everything between the `<!-- GEN:… -->` markers. Prose outside the markers (intro, headings, styles) is safe to edit by hand.

  **The `GEN:SCHEMA` markers must stay OUTSIDE the `<script type="application/ld+json">` tag, which the generator emits itself.** An HTML comment between the opening tag and the opening `{` makes the block invalid JSON and strict parsers reject the entire graph — v0.9.0 shipped it that way and all 24 nodes were unparseable until v0.9.5. If you ever move a marker, re-run `node -e "JSON.parse(...)"` on the block, not just `--check` (which compares the two files and happily confirms that both are broken in the same way).

  **`type` decides authorship, so get it right** — it selects both the section and the schema claim:
  - `OPED` · `COLUMN` · `BLOG` · `ARTICLE` → "Written by", emits `author: {@id: #person}`
  - `INTERVIEW` · `QUOTED` · `FEATURE` → "Interviews & commentary", emits `about:` + a `Person.subjectOf` reference

  Miscategorising an interview as authored is both a factual error and a schema one. An unknown `type` makes the generator **fail loudly** rather than guess — if you add one, extend `KIND` in the script and make the authored/about call deliberately. (Precedent: TechRound "GCSE Results Day" is a roundup by another author quoting him, not his byline; it was mislabelled `FEATURE` until 2026-09-08.)

  **When a publisher takes a piece down, set `offline: true`. Never delete the entry and never change its `url`.** The row stops being a link on both the wire and `writing.html` and shows OFFLINE with the note "Original no longer online". The Article node keeps its `@id`, `url` and `author`/`about` claim, so the knowledge-graph credit survives the link rot. Precedent: Platform6, v0.13.6.

  `node tools/build-writing.mjs --check` exits non-zero if the two files have drifted — run it if you're unsure whether someone hand-edited the archive.

  **Why the archive exists:** the homepage wire is client-rendered inside two nested `display:none` containers, so any crawler that doesn't execute JS sees nothing. Verified 2026-09-08 — a non-JS fetch of `/` returned zero article titles. Googlebot renders JS and was fine; the OpenAI, Anthropic and Perplexity crawlers execute none. `writing.html` is the static mirror that fixes that.

  **Keep Article nodes thin** — the generator emits only `url`, `name`, `publisher`, `datePublished`, and one of `author`/`about`. No `image`, no `articleBody`. Fat nodes for content hosted on someone else's domain read as rich-result farming and risk a "structured data does not match page content" manual action. Every schema node maps 1:1 to a visible row; keep it that way.
- **Add an event**: ONE edit, then one command.
  1. Add an object to `EVENTS` with the fields above, and drop its photos into `photos/`. `url` links the card to a source. Set `archived:true` for interviews/past appearances, `feat:true` for featured 2-col cards.
  2. Run `node tools/build-gallery.mjs` to regenerate `gallery.html` + `sitemap.xml` and the photo sizes in `index.html`.

  Position in the array does not matter — `k` decides the order everywhere. Never hand-edit `gallery.html`'s figures or its schema.
- **Add a build**: add to `BUILDS` for hardcoded entries, or add to `BUILDS_OVERRIDES` keyed by repo name for repos that should merge with API data. **Then run `node tools/build-projects.mjs`** — `BUILDS` also feeds the static mirror that non-JS crawlers read.
- **Exclude a repo**: add `'repo-name': {skipApi:true}` to `BUILDS_OVERRIDES`.
- **Deep-link into a panel**: `#bio`, `#work`, `#projects` open a tab; `#builds`, `#writing`, `#events` open the projects tab on that subtab (the empty COMMUNITY subtab was removed 2026-10; `#community` now falls back to the bio tab). `gallery.html` links back with `./#events`; the footer links to the archive pages themselves and carries no hash links. While the tab bar is stuck, a tab switch scrolls the new panel to just under it (on a phone, where the bar scrolls away, to just under the topbar). The initial subtab is selected by the `goSub` call near the end of the script, after every renderer (it also fires the row stagger) — setting it earlier gets overwritten.
- **Swap photos**: drop files into `photos/` (color is fine, CSS converts to B/W), update the `src` in that event's `pics[]` or in the bio `<figure>`s, then run `node tools/build-gallery.mjs`. Name files descriptively — the filename is itself an image-search signal, so `daniel-uusitalo-machn-leipzig-2026.jpg` beats `contact-04.jpg`.
- **Bump version**: the version string lives in **3** places in `index.html` — update all three when releasing: (1) the `personal site v0.x.x` comment near line 5, (2) the hero `.meta` caption span `PERSONAL SITE / V0.x.x`, (3) the footer `V0.x.x / DEPLOYED` line. None of them is in JSON-LD or head meta. **`DEMO_COMMITS`** carried a fourth (`feat: ship v0.x.x`) until v0.12.0; it no longer does, the fallback feed is all undated placeholder commits, so don't hunt for one. Also update `currently v0.x.x` in this file's first paragraph. Search for the current version to find them all.

  The footer also carries a hardcoded `DEPLOYED YYYY.MM.DD` — it is the only date readout on the page that is not computed, so it goes stale the next time you push without touching it. Update it in the same pass.
- **Refresh the contribution heatmap**: `node tools/build-contributions.mjs`. **Since 2026-09-19 a GitHub Action does this for you** (`.github/workflows/contributions.yml`): every six hours at :17, on every push to `master`, and on a `workflow_dispatch` button in the Actions tab. You should never need to run it by hand. It commits to `master`, which is also the deploy. The push trigger does not recurse — a commit made with `GITHUB_TOKEN` cannot start another workflow run, which is GitHub's own loop protection, not something this file arranges. Expect roughly one bot commit whenever the numbers actually move, and one a week otherwise — the generator refuses to rewrite the file just to bump its own snapshot date, but refreshes anyway every 7 days so `--check`'s staleness guard stays meaningful. The grid is a fixed 12-month window because that is all GitHub's fragment serves, and there is nothing earlier to show — full-year fetches for 2023, 2024 and 2025 all return zero active days, the account's first public repo being from 2026-02-17. **Commits only reach this graph if their author email is on the GitHub account**, so an unrecognised `git config user.email` silently deletes work from it.

  ⚠️ **Most of what this card shows is private work, and a GitHub account setting controls whether any of it appears.** Measured 2026-09-19 over the card's own 12-month window: 731 contributions, of which **672 are private** and only 53 are public commits. If "Include private contributions on my profile" is ever switched off, the card drops to roughly 60 and the year looks empty. The script would be working perfectly and the number would still be wrong. Check that setting before debugging anything here.

  Two traps in that script, both hit on 2026-09-19 and both now guarded:

  - **GitHub's calendar lags its own commits API.** Adding an email to the account re-attributes past commits within the hour, but the calendar is a cached aggregate and rebuilds on its own schedule; eight days were still short, one of them showing zero against three pushed commits. There is no way to force the rebuild from outside. The script therefore fetches every default-branch commit from every non-fork repo and takes `max(calendar[day], attributedCommits[day])`. That can only raise a day to a number of commits that provably exist, each nameable by SHA, and it becomes a no-op once GitHub catches up — which is why it stays in permanently instead of being a one-off patch. Private repos still come from the calendar, the only source for them.
  - **The fragment is row-major, not column-major.** It is seven `<tr>`, one per weekday, each holding 53 `<td>`. Document order is therefore every Sunday, then every Monday, and so on. Slicing that into sevens builds a "week" out of seven consecutive Sundays and ships a scrambled grid that still looks plausible at a glance — check the `title` attributes within one `.gh-col`, they must be consecutive dates. The script now sorts by date and asserts there is no gap before rendering.
- **Commit log**: `CFG.GITHUB_USER = "danieljpuusitalo"`. On load it reads the public events feed to learn the four public repos most recently pushed to, then reads each repo's commits endpoint and merges by date (up to six unauthenticated requests per visit, against a 60/hour per-IP limit). Bot commits and the heatmap re-snapshot commits are dropped. Falls back to `DEMO_COMMITS`, labelled STATIC, when rate-limited or offline. No token, no server.

  **Why two hops (fixed 2026-09-25, v0.12.6).** The original code read `payload.commits` off each `PushEvent`. GitHub's public events API no longer includes that array: a push payload is only `before`, `head`, `ref`, `push_id`, `repository_id`. The `.slice` on `undefined` threw, the `catch` swallowed it, and every visitor saw the STATIC fallback while the page claimed a live log. Since v0.12.6 `DEMO_COMMITS` holds real commits (every SHA resolves in a public repo) with a fixed date in the time column, so the fallback is stale rather than fictional. If the feed ever shows STATIC on a normal connection, check the API shape first, not the network.

## Voice rules

Concise, data-anchored, Nordic-humility-with-an-edge. No self-aggrandizing first person ("I lead", "I source" → describe the work, not the ego). No generic VC filler. Playful is fine ("flash tax", "PILGRIMAGE"), cringe is not.

- **No em dashes, and no `--` standing in for one.** Anywhere a visitor can read: page copy, `alt` text, captions, data arrays, the README. Recast the sentence, or use a colon, a comma, or a full stop. Daniel asked for this explicitly (2026-09-12) and the site was swept clean of them; a reintroduced one is a regression.

  En dashes stay where they are typographically correct — date and number ranges only (`2022–2023`, `15–16 Sep`). CSS custom properties (`var(--fg)`), CLI flags (`--check`) and the `--:--:--` clock placeholder are not prose and are obviously fine.

## Analytics

Cookieless GoatCounter analytics is live (`danieluusitalo.goatcounter.com`), wired into all seven HTML files (`index.html`, `writing.html`, `press-kit.html`, `gallery.html`, `404.html`, `fi/index.html`, `sv/index.html`). Footer copy updated to "no cookies".

## Facts already verified (don't re-research)

LinkedIn `/in/danieljpuusitalo`, GitHub `danieljpuusitalo`, Medium `@danieljpuusitalo`, X `@Daniel_Uusitalo`. Career: Helen Ventures (energy CVC) before 4impact; Aalto MSc, Brunel BSc; WEF Global Shaper, Climate Reality Leader, Davos50 Delegate WEF 2025; ArcticStartup contributor. Fund II: €68M, closed 11/2024, EIF + Invest-NL, SFDR Art. 9.

## Verification before calling anything done

Run all six drift checks — they are the cheap half and they catch the failure nobody notices, a mirror quietly going stale:

```
node tools/build-writing.mjs       --check
node tools/build-gallery.mjs      --check
node tools/build-projects.mjs     --check
node tools/build-contributions.mjs --check
node tools/build-css.mjs          --check
node tools/build-sitemap.mjs      --check
node tools/check-entity.mjs
```

The last one is the entity guard: it pins what crawlers read (the Person graph, the canonical bio in all nine places, head meta, headings, image and sitemap URLs) against `tools/entity-baseline.json`, and fails on an em dash or the forbidden role word in visitor text. If a change to any of that is deliberate, re-capture with `node tools/check-entity.mjs --write-baseline` and read the baseline diff before committing it.

Then open `index.html` in a browser: check all three tabs + subtabs, filter chips, lightbox (click photo, Esc closes), no console errors. Also check ~390px width (mobile layout shifts) and the 860 and 1100 edges. Nothing visible under 11px, no horizontal overflow. Reload once with JavaScript disabled: every panel open, no tab bar, nothing hidden. Print preview: all three panels present, writing + events visible, white page, dark text, photos unfiltered, no fixed bars. Negative mode [D]: verify the route map is visible in both modes (New York shows on desktop; it is off the ≤860 crop by design).

If you touched schema, re-parse it rather than trusting `--check`, which only proves two files agree and will happily confirm that both are broken the same way:

```
node -e "const h=require('fs').readFileSync('gallery.html','utf8');JSON.parse(h.match(/ld\+json\">([\s\S]*?)<\/script>/)[1]);console.log('ok')"
```

**If you changed anything a crawler reads**, confirm it survives without JavaScript. Strip `<script>` and `<style>` from the file and check the content is still in the text — that is exactly what the non-Google crawlers see. The projects mirror exists because that check failed in the 2026-09-12 audit.

## Deploy

GitHub Pages (repo root, `index.html` is the entry). `.nojekyll` present. Custom domain `danieluusitalo.com` via the `CNAME` file + GoDaddy DNS (4 A records `@` → `185.199.108–111.153`, `www` CNAME → `danieljpuusitalo.github.io`), Enforce HTTPS on. All absolute URLs (canonical, `og:url`, `og:image`, JSON-LD, `sitemap.xml`, `robots.txt`) use `https://danieluusitalo.com/` at ROOT — no `/danieljpuusitalo/` subpath. Verified in Google Search Console as a Domain property (DNS TXT); sitemap submitted.
