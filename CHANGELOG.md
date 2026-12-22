# Changelog

## v0.17.0 - 2026-12-22 "link previews"

Each companion page now has its own share image. A link to the writing archive, press kit, photo archive or the Finnish and Swedish pages shows that page's title and a photo, instead of the homepage image. The images live in `og/` and are drawn from `tools/og-cards.html`.

New `llms.txt`, a short plain-text guide to the site for AI crawlers. New `tools/indexnow.mjs` and its key file, which tell Bing and other IndexNow engines when a page changes.

The README is now a short profile, because GitHub shows it on the account page. The site documentation moved to `docs/SITE.md` and lost its outdated parts. No change to visible page text or structured data.

## v0.16.0 - 2026-12-22 "på svenska, suomeksi"

Two new pages: a short profile in Finnish at `/fi/` and in Swedish at `/sv/`. Both describe the same Person as the homepage, and all three pages name each other through `hreflang`. The homepage footer gains a small EN / FI / SV row beside the version number.

`check-entity.mjs` now covers the two pages and fails if the language links stop matching. `build-css.mjs` and `build-sitemap.mjs` cover them too. No change to the English bio or the homepage's structured data.

## v0.15.5 - 2026-12-22 "a face in search"

The site icon is now a real file. It was an SVG written into each page as a `data:` link, a format Google's favicon docs do not list, and search results showed a generic globe beside every page. The same drawing now ships as `favicon.ico` (16, 32, 48) and `favicon.png` (192), linked from all five pages.

The sitemap dates are now derived instead of typed. Three of the four had gone stale. `tools/build-sitemap.mjs` fingerprints what a crawler reads on each page and moves its `<lastmod>` only when that changes; `--check` fails if a page moved and its date did not. The starting dates come from running the same fingerprint back through the git history.

No change to any visible text, photo, heading or structured data.

## v0.15.4 - 2026-12-22 "five VCs"

Content-only release. The writing archive gains Impact Loop’s "More deals, fewer hires, real concerns: Five VCs on how AI is changing the investing game" (22 December 2026). It is filed as QUOTED because it is a roundup of five investors, so it sits under Interviews & commentary and emits `about`, not `author`. It takes the LATEST badge and the first ticker slot. The `sitemap.xml` `lastmod` for `writing.html` and the footer deploy date move with it.

## v0.15.3 - 2026-12-06 "on the edge"

Behaviour fix. Nothing a crawler reads changed.

- **Tab shutter line.** The line that marks a tab switch was fixed at the middle of the screen, so near the top of the page it cut across the hero, which does not change. It now runs along the top edge of the new panel, just under the tab bar, wherever that edge comes to rest after the switch. `settleUnderBar` returns that position; the CSS `top:50%` is only the fallback. Checked at 1440, 800 and 390 wide, from the top of the page and from deep in a panel: the line lands on the tab bar's bottom edge in all six.

## v0.15.2 - 2026-12-06 "results"

Content-only release. The LIBRARY build cards gain outcomes and move closer to one length. The only crawler-visible change is the projects mirror, regenerated from `BUILDS`.

- **Team Intelligence** states its use: 5 pre-seed to Series A deals, €16.5M in transaction volume, around €10k of external team assessments replaced (Dec 2026). "Nordic company registries" becomes "company registries".
- **OCS-Engine** names its scale and purpose: two chiropractic studios with annual revenues of €900k, built to drive appointments, visibility and SEO.
- **Sifter** states 900 installs (Dec 2026).
- **FloatNote** is brought up to date: the weekday Claude job, and the Cloudflare sync server that is replacing Firebase and runs the same app on the phone. Its tags swap `firebase` for `cloudflare`.
- **Equity Cockpit**, **This Website** and **Salient** are shortened.

## v0.15.1 - 2026-11-28 "back on top"

Phone follow-up. Nothing a crawler reads changed.

- **Tab bar on phones, reverted.** At 560px and below the bar is back in its place after the hero and the ticker, directly above the panels, and it no longer follows the reader: it is static there and scrolls away with the page. The numerals stay, in one row with the name as on desktop. The bottom pinning, its taller cells, the home indicator padding, the padding at the foot of the page and the tooltip lift are gone. A tab switch from deep in a panel still lands at the start of the new panel, just under the topbar. Above 560px nothing changed.

## v0.15.0 - 2026-11-28 "thumb reach"

Phone release. Nothing a crawler reads changed.

- **Boot check.** The page now decides whether to fold its tabs by a positive check, not by listening for errors. A small script right after the main one drops `html.js` only if the main script never reached its last line, where it sets `html.booted`. The head guard's error listener now only removes the intro flash. Before, any error event during load unfolded the page, including errors from scripts the browser itself injects. On a phone that showed every panel open with no tab bar. A Playwright WebKit run with the iPhone 15 profile did not reproduce that, so the cause is suspected, not confirmed.
- **Tab bar on phones** (reverted in v0.15.1). At 560px and below the tab bar is fixed to the bottom of the screen: three equal cells, each with its numeral over its name, padded for the home indicator. The page is padded by the same height so the footer ends above it. A tab switch scrolls the new panel to just under the topbar. The route map's tooltip is lifted so it never runs under the bar.
- **Route map on phones.** At 560px and below the map is recomposed instead of cropped. It uses a taller frame, about 230 to 250px high. The Finnish stops are spread out, with their labels clear of each other and of the dots. New York is pinned to the left edge with an arrowhead pointing off the map, and the route is redrawn through the new positions. The labels stay at 11px. The markup still holds the full map, and the script restores it above 560px.

## v0.14.2 - 2026-11-23 "the alum"

Content-only release. The writing archive gains Aalto University’s alumni profile "Alum Daniel Uusitalo: My journey has taken me from Aalto to The Hague into the world of impact investing" (23 November 2026). It is filed as INTERVIEW because it is a profile written by the university around his quotes, so it sits under Interviews & commentary and emits `about`, not `author`. The row links to the university’s English edition. It takes the LATEST badge and the first ticker slot. The `sitemap.xml` `lastmod` for `writing.html` and the footer deploy date move with it.

## v0.14.1 - 2026-11-17 "the reaction"

Content-only release. The writing archive gains Impact Loop’s "VC’s react to Jensen Huang drama: ‘Plenty of lessons for early-stage startups’" (16 November 2026). It is filed as QUOTED because it is a roundup of investor reactions, so it sits under Interviews & commentary and emits `about`, not `author`. It takes the LATEST badge and the first ticker slot. The `sitemap.xml` `lastmod` for `writing.html` and the footer deploy date move with it.

## v0.14.0 - 2026-11-16 "on the grid"

Redesign release. All five pages now draw from one token system and one 12-column grid. Motion is cut back to a fixed budget, and the page stays readable with JavaScript off or after a script error. Nothing a crawler reads changed. These are byte-identical to v0.13.7:
- titles, meta and og tags, and canonicals
- h1 and h2 text, and the canonical bio
- the `src`, `alt`, `width` and `height` of every image in the markup
- every JSON-LD block

The only new anchors are the skip links on the companion pages. A new check now pins all of this.

### Visible
- **Tokens.** Colours, type sizes, tracking, line heights, spacing, z-index and motion durations are custom properties, defined once in `tools/base.css`. `tools/build-css.mjs` copies that file into a `GEN:BASECSS` block in all five pages. `index.html` gets the whole file. The four companion pages get everything above the `END TOKENS` line: the tokens, the writing row and the shared base.
- **Type floor and contrast.**
  - Nothing renders below 11px, on any page, at any width or in print.
  - Body copy moves to a brighter `--text` token, hairlines are lifted and `--line-strong` is added.
  - Negative mode gets its own heatmap and gridline colours.
  - Breakpoints are 560, 860 and 1100.
- **Hero on the grid.** The hero has one caption row (version on the left, the NOW line on the right) and a full-bleed ticker under it. The tab bar moves between the hero and the panels, spans the full width and sticks under the topbar.
- **Route map.**
  - At 860 and below it crops to Europe and its labels render at 11px. Its stops respond to tap.
  - Without JavaScript the labels used to shrink with the map, as small as 3px on a phone. They now render at 14 map units above 1100 wide and are hidden at 1100 and below. The dots and the route stay.
- **BIO.** The canonical bio is the lead paragraph, at lead size. The facts form a 2 by 4 sheet under the copy, beside the photos. The conviction quote runs the full width.
- **WORK.**
  - The lead is two halves: the intro, and a fund sheet led by the AUM figure.
  - Tracks run two to a row.
  - The record sits on the 12-column grid with a timeline rule. Affiliations and education sit side by side above 860px.
  - Two empty rule elements that doubled the hairline are gone.
- **LIBRARY.**
  - The GitHub card holds the identity plus a full-width heatmap.
  - The first two builds are drawn wide (`FEATURED_BUILDS`), in the static mirror as well.
  - The writing row has one shape, shared with `writing.html`.
  - At 860 and below the filter chips stay on one line that scrolls sideways.
  - The events checklist is compact, and the event role is a caption.
  - The featured event card spans two rows, so its neighbours no longer stretch.
- **Companion pages.** `writing.html`, `gallery.html`, `press-kit.html` and `404.html` use the index's top bar, page title, 12-column grid, footer, skip link and landmarks. Gallery photos get the halftone screen and viewfinder brackets, in CSS only.
- **Removed:**
  - the name marquee above the footer
  - the ghost panel numerals
  - the cursor-following glow on cards
  - magnetic tabs
  - the custom cursor
  - the shutter-bar wipe between tabs, which is replaced by a 150ms line
- **Print.** Every page prints dark on white. The companion pages used to print light text on a black page. On the index, the GitHub avatar prints without its filter, and the writing filter chips, which ran off the page, are left out.

### Behaviour
- **Resilience.**
  - With JavaScript off, or after a script error during startup, everything is visible. The intro overlay, closed tabs and row start states apply only under `html.js`. An error removes that class until the main script's last statement sets `html.booted`.
  - Without the script the tab bar steps aside and every panel is open.
  - Each feature block runs on its own, so one that throws cannot stop the rest. Storage and media-query calls are guarded.
- **Tabs.** Tabs follow hash changes. A switch while the bar is stuck brings the new panel to just under the bar. The panel swaps at once, and the shutter line never delays a switch.
- **Motion budget.**
  - Grain is a static texture.
  - The commit feed renders once instead of typing itself out.
  - Headlines fade in without blur.
  - The dot field redraws only while the pointer moves.
  - The ticker pauses when scrolled off screen.
  - Looping animations stop outright under reduced motion.
  - A dashed reticle appears around the native cursor over photographs only.
- **Accessibility.**
  - The tablist role moves off the `<nav>` landmark onto an inner element.
  - Controls reach 44px on touch screens and at phone widths.
  - Event photos get a button outside the card link that opens the lightbox from the keyboard and returns focus on close.
  - The footer [D] hint is now a button. It toggles negative mode in step with the key and reports its pressed state.
  - Companion pages get the site focus ring.
- **Images and fonts.**
  - Script-rendered photos carry `width` and `height` from a generated size table. `GEN:PHOTODIMS` is written by `build-gallery.mjs` from the image files and covered by its `--check`.
  - The bio portrait and the first two gallery images load eagerly.
  - The companion pages load fonts without blocking first paint, as the index already did.
- **Entity check.** `tools/check-entity.mjs` compares head meta, JSON-LD, headings, the bio sentence, bio images and the sitemap against `tools/entity-baseline.json`. It derives the writing, gallery and builds checks from the data arrays. The contributions workflow runs it after the drift checks, as a non-blocking step.
- **Cleanup.** The hero one-liner's class is now `lede`. Dead CSS and JS are removed, and inline styles move to classes.

## v0.13.7 - 2026-11-04 "pockets"

Events tab checklist.

- Angel Prize 2026, Stockholm (9 December, Nordic Angels) added to `EVENT_CHECKLIST`, with its name linking to the event page. Entries take a new optional `url`.
- The checklist folds by year: one `<details>` pocket per year, newest first, with a count of events and how many are upcoming. The pocket holding the next upcoming event opens by default, otherwise the newest year does. Adding the first 2027 event is enough to open a 2027 pocket and fold 2026; no year field to maintain.
- The checklist is client-rendered and not in any schema or static mirror, so no SEO surface changed.

## v0.13.6 - 2026-11-04 "link rot"

Health-check release. Nothing that identifies him changed: bio, titles, meta and og tags, canonicals, slugs and every JSON-LD block are byte-identical (verified by diffing each page's schema before and after).

- platform6.fi is down (503 since at least August, certificate expired in October, no archived copy). The Platform6 piece "Attracting International Capital in the New Nordics" stays in the archive and keeps its Article node, `author` claim and `@id`, but its row is no longer a dead link. On the homepage wire and in `writing.html` it renders as a plain row marked OFFLINE, with the note "Original no longer online". New optional `offline: true` field on `WRITING` entries; `build-writing.mjs` handles it.
- The two Platform6 events no longer link to the dead platform6.fi homepage, on the event cards and in the gallery captions. Photos, alts, captions and anchors are unchanged.
- `404.html` links are root-absolute, so they work from nested missing paths such as `/a/b` (they previously resolved to `/a/b/writing.html`).
- `sitemap.xml` `lastmod` for `/`, `gallery.html` and `press-kit.html` now match when each page last changed.
- The live commit log fetches the last 30 commits per repo instead of 8. Heatmap bot commits are filtered out, and they had been pushing this repo out of the log.
- Removed a stale editing comment.

## v0.13.5 - 2026-11-04 "expert advice"

Content-only release. The writing archive gains Financial Tech Times' "Avoiding Common Pitfalls in Impact Investing: Expert Advice" (3 November 2026). It is filed as QUOTED because it is a roundup by another author with him as one of many contributors, so it sits under Interviews & commentary and emits `about`, not `author`. It takes the LATEST badge and the first ticker slot. The `sitemap.xml` `lastmod` for `writing.html` and the footer's deploy date move with it.

## v0.13.4 - 2026-10-19 "on the store"

Sifter (PRJ/09) is live on the Chrome Web Store. Its card moves from IN DEVELOPMENT to LIVE and now links to the store listing instead of the GitHub repo, in both `BUILDS` and `BUILDS_OVERRIDES`, so the static mirror and the client-rendered card agree. The description is unchanged. The static projects mirror is regenerated and the footer's deploy date moves with it.

## v0.13.3 - 2026-10-18 "say what it does"

Projects tab (03/BUILDS): every card's copy rewritten to be literal, and one card added.

- Salient added as PRJ/10, IN DEVELOPMENT: a browser tower defence game on a deterministic lockstep simulation. No link, the repo is private.
- All ten descriptions now state what the project does and what it can do, with the sales phrasing removed. Tech moved into the tags.
- Team Intelligence tags follow the same pattern as the other cards: three stack tags.
- FloatNote describes the 2.x to-do app instead of the original notepad.
- OCS-Engine and Equity Cockpit copy corrected to match what each one actually does.
- The static projects mirror is regenerated (10 cards). No meta tag, schema, photo or other tab changed.

## v0.13.2 - 2026-10-17 "streamlined"

Two label changes on the work tab (02). Subtexts are unchanged.

- Affiliations: The Climate Reality Project is now labelled NETWORK, the same as WEF Global Shapers (was CLIMATE).
- Education: degree subjects removed from the three rows, which now read Aalto University, Massachusetts Institute of Technology and Brunel University London. The MSC, Professional Program and BSC labels and every subtext stay.
- No meta tag, schema, heading or photo changed.

## v0.13.1 - 2026-10-17 "the strip fills itself"

The contact sheet on the bio tab (01/GALLERY) now picks up new events automatically. It used to need a hand-set `sheet:true` on a photo, so the three 2026 events added since were in the gallery and on the events tab but never reached the strip.

- Every event now puts one frame on the strip: its `sheet:true` picks if it has any, otherwise its lead photo.
- `sheet:false` on an event keeps it off. The six older events that were never on the strip carry it, so the existing nine frames are unchanged.
- Impact/Week 2026, Nordic Tech Week 2026 and Techarena Zero 2026 join the strip (12 frames, newest first).
- No photo, alt text, caption, gallery entry, heading, meta tag or schema changed. The three new frames reuse images already on the page with identical alt text.

## v0.13.0 - 2026-10-17 "less shouting"

Design polish release. The site reads simpler: fewer caps, fewer boxes, less motion. No copy, photo, caption, alt text, heading, meta tag or schema changed.

### Visible
- Card titles, track roles, fact values and event names are sentence case at 600 to 800 weight. Uppercase is now reserved for the hero name and the section headlines.
- Outlined text (`.hollow`) is filled with the background and stroked underneath, so the variable font's overlapping contours no longer show inside the letters.
- The builds grid and the bio facts are drawn with hairlines instead of grey gaps and boxes.
- The conviction paragraph is set as a pull quote with a rule on its left.
- The hero meta line drops the city route; the route map above it already shows it.
- The empty COMMUNITY subtab is gone. `#community` falls back to the bio tab.
- The topbar clock drops its seconds, and the status dot no longer pulses.
- Negative mode inverts the event frames and the lightbox only; the bio photos stay positive.
- On phones the route map is cropped to Europe instead of scrolling sideways.

### Behaviour
- Reveal-on-scroll hides content only when an inline script has set `html.js`, and any script error removes it, so a failed script leaves a readable page instead of a blank one. Without JavaScript the two bio photos are now visible.
- The Den Haag ping is a CSS animation instead of SMIL, so reduced motion stops it. Smooth scrolling is reduced-motion aware too.
- The dot field draws in eight alpha batches per frame, halves its frame rate on touch devices and debounces resize. The cursor ring stops its loop once settled.
- GitHub requests time out after six seconds and are cached for 30 minutes per session; the live feed pauses while the tab is hidden.
- The lightbox makes the page behind it inert and locks its scroll. Tab lists support Home and End.
- Captions and alt text are attribute-escaped when rendered.
- Google Fonts load without blocking first paint.

## v0.12.10 - 2026-10-17 "the winning team"

Content-only release. The events section gains Impact/Week 2026 (Norrsken House Barcelona, 14–15 October 2026), role HACKATHON WINNER: his team won the Fixathon there. The photo is a 3:2 crop of the stage under the Norrsken sign, with the Fixathon Impact/Week Winning Team 2026 banner in frame. `gallery.html` and the image block of `sitemap.xml` are regenerated from it, and the footer's deploy date moves with it.

## v0.12.9 - 2026-10-16 "the follow-up"

Content-only release. The writing archive gains Impact Loop's "EU-Inc dream collides with political reality: ‘It’s going in the wrong direction’" (15 October 2026), filed as QUOTED, so it sits under Interviews & commentary and emits `about`, not `author`. It follows up the March 2026 Impact Loop piece on the same proposal, which is already in the archive. It takes the LATEST badge and the first ticker slot. `sitemap.xml` `lastmod` for `writing.html` and the footer's deploy date move with it.

## v0.12.8 - 2026-10-11 "one more profile"

Schema-only release. The `Person` node's `sameAs` gains Daniel's World Economic Forum profile, `weforum.org/people/daniel-uusitalo/`. The Wikidata item now carries the matching World Economic Forum ID (P10347, `daniel-uusitalo`), so the site and Wikidata name the same profile. No visible copy changed. The footer's deploy date moves with it.

## v0.12.7 - 2026-10-07 "one more row"

Content-only release. The writing archive gains The Drop's session summary of "The Electric Stack: Who Wins?", the panel he co-hosted (September 2026, filed as QUOTED, so it sits under Interviews & commentary and emits `about`, not `author`). It went live on 2026-10-01 without a version bump; this release records it and moves the footer's hardcoded deploy date, which had stayed at 2026.09.25.

## v0.12.6 - 2026-09-25 "the log was a prop"

### The live commit log was never live

The feedbox read `payload.commits` off each public `PushEvent`. GitHub's public events API stopped shipping that array: a push payload is now only `before`, `head`, `ref`, `push_id` and `repository_id`. The `.slice` on `undefined` threw, the `catch` swallowed it, and every visitor saw the STATIC fallback under a heading that said live. The fallback itself was eight invented commits in repos that do not exist.

Two hops now: the events feed says which four public repos moved most recently, each repo's commits endpoint supplies the commits, and they merge by date. Bot commits and the heatmap re-snapshot commits are filtered out so the ticker shows work, not upkeep. Verified against the real API: 15 commits across sifter, this site and equity-cockpit. The fallback is now eight real commits with a fixed date in the time column, so when the API is rate-limited the log is stale rather than fictional. Feed lines are built with `textContent` rather than `innerHTML`, since the messages come off the network.

### Projects: two promotions and a new card

- **Team Intelligence** and **OCS-Engine** move from IN PRODUCTION to LIVE, matching the other shipped cards. Both descriptions rewritten for clarity: what the two lenses are, what the evidence pipeline actually checks, where the engine publishes and what gates it. The OCS test count read 554; the suite has 1,098 tests on `master` today, so the card now says "over a thousand" rather than a number that goes stale.
- **Sifter** gets an editorial card (PRJ/09, IN DEVELOPMENT) instead of the auto-generated one-liner the API produced. The description explains why native ads slip past blockers and how the extension finds and hides them in place under a time budget.
- **This Website** now mentions the self-refreshing contribution heatmap and the crawlable archives. The "weekend build" tag was retired: the site is at v0.12.6.

## v0.12.4 - 2026-09-23 "the same graph, drawn twice"

### Schema: every entity the Person points at now names itself

The `Person` node has declared `sameAs` its Wikidata item for months, but everything it pointed *at* was a bare string: an employer called "4impact capital", schools called "Aalto University", a place called "The Hague". Wikidata already models all of these as items, and the Wikidata item already links to them. The site was describing the same graph as Wikidata without saying so.

Each nested entity now carries a `sameAs` to the same Wikidata item the Wikidata statement uses, read back from the live item rather than recalled:

| On the site | Links to | Wikidata property it mirrors |
|---|---|---|
| `worksFor` 4impact capital | Q141104168, plus the fund's own LinkedIn and Crunchbase pages (taken from 4impact.vc's own links) | P108 |
| `alumniOf` Aalto, Brunel | Q300980, Q932411 | P69 |
| `alumniOf` Helen Ventures (new) | `parentOrganization` Helen, Q3129981 | P108 (past) |
| `alumniOf` Global Shapers | Q24817272 | — |
| `memberOf` Climate Reality Project | Q5133444 | — |
| `hasOccupation` (now two) | Q16023665 venture capitalist, Q557880 investor | P106 |
| `nationality`, `homeLocation` | Q33, Q36600 | P27, P937 |

Helen Ventures was already on the visible CV row, so the new node maps to content on the page. No new facts were added, only links from the facts that were already there.

The homepage's page node is now a `ProfilePage` with `mainEntity` pointing at the Person. It was a plain `WebPage`, which left the press kit as the only page on the site declaring itself a profile page, although the homepage is the canonical one.

### Titles carry the name as it is written

Companion-page titles read `press kit / daniel uusitalo`, while the schema `name` on each page used the capitalised form. The `<title>` is the blue link in search results and the headline on a shared card, so it now follows the name rule too: `Press kit / Daniel Uusitalo`, and the same for writing, the gallery and the 404.

### Clarity

- **A way home at the top of every companion page.** The press kit, gallery and writing archive only linked back to the index from the footer, or from a word inside a paragraph. A journalist arriving on the press kit from a search result had to scroll to the bottom to find the rest of the site. The file label now starts with `← Index`.
- **A tab click during the shutter wipe is queued instead of dropped.** A click on a second tab within 520 ms of the first was silently ignored, which looked like an unresponsive tab. The latest click now runs when the wipe finishes.
- **The gallery's count line is readable.** It was 10px text in `--faint`, about 1.8:1 against the background. It now uses `--dim`, like every other line of meta text.

### Event names

- The Tirana event is now named "Tirana Slush'd 2025" everywhere: the card, photo alt text, gallery captions and sitemap image captions. The link stays on slush.org.
- Every event name now carries its year: "Pitch Events at Antler Helsinki 2024" and "Civics Innovation Hub 2025" joined the rest. NODUS Talks keeps its multi-year name, and interviews stay named after the outlet.

## v0.12.3 - 2026-09-20 "an eighth card"

Equity Cockpit joins the builds grid, as PRJ/07. This Website moves down to PRJ/08 to keep the numbering sequential.

Added to both `BUILDS` and `BUILDS_OVERRIDES`, so the client-rendered card and the static mirror non-JS crawlers read agree, then regenerated the mirror inside `#builds-grid` with `build-projects.mjs`. No engine change: this is a content-only release.

## Unreleased - 2026-09-19 "the check that cried wolf"

No version bump, because nothing a visitor can see changed and no byte of committed content moved.

`node tools/build-projects.mjs --check` reported drift on a clean tree, immediately after a checkout, with nothing to fix. Running the generator produced a file `git diff` called identical, and the check then passed. The cause is line endings. Git was set to check files out as CRLF on this machine, the generators build their markup in plain JS where a joined block is always LF, so the block sitting in `index.html` and the block the generator produced could never compare equal. CI runs on Linux, saw LF, and passed. The local check was the one lying.

Only this generator tripped, which is why it went unnoticed: it is the only one that joins its cards with an explicit `'\n'` and then compares whole files. The contributions check validates structure rather than diffing, and the writing and gallery checks target files that happened not to hit the same path.

Fixed with a `.gitattributes` that checks every text file out as LF. The blobs in history were already LF, so this changes nothing that is stored, verified with an empty `git add --renormalize` diff. It only stops git rewriting line endings on the way out, which makes the local checks and CI finally agree about the same tree.

## v0.12.2 - 2026-09-19 "four times a day, and on every push"

Nothing on the page changed. The job behind it did.

Daily was the wrong cadence for the one square a visitor is most likely to look at, the one for today, which could sit most of a day out of date. It now runs every six hours and on every push to `master`, so a commit from the laptop is on the card within about fifteen seconds. That is close to free in the commit log as well as on the runner, because the generator already refuses to rewrite `index.html` just to bump its own snapshot date: extra runs are almost always a no-op, and only real movement produces a commit.

Adding a `push` trigger to a job that itself pushes looks like a loop and is not one. A commit made with `GITHUB_TOKEN` cannot start another workflow run; that is GitHub's protection, not an arrangement in this file. Verified by watching the bot's commit land and confirming no run followed it. What the trigger does create is a genuine race, since a push-triggered run and a scheduled one can now overlap, so the push is wrapped in a rebase-and-retry rather than failing and leaving the card a cycle behind.

The runner also warned that both pinned actions target a deprecated Node. `actions/checkout` moves to v7. `actions/setup-node` was deleted rather than upgraded: the runner image already ships a current Node and the script is dependency-free ESM, so pinning a version bought nothing while adding a second third-party action to keep from rotting. The job prints `node --version` now, so the log still records what it ran on.

## v0.12.1 - 2026-09-19 "a resize that was not a resize"

The heatmap hides whichever of its 53 columns do not fit, so the container never clips one down the middle. It measures on load, which is useless here: the card sits inside a panel that is `display:none` until its tab is clicked, so the first measurement is always zero and no `resize` event ever follows.

`ResizeObserver` is the obvious instrument and it does not work. The heatmap is 665px wide before the panel is hidden and 665px after it is shown, and a box returning to a size it already had is not a resize, so nothing fires. Confirmed by observing a full hide-and-show cycle and collecting zero notifications. Becoming visible is an intersection, not a resize, so it uses `IntersectionObserver` now.

That alone still left a beat where a half-cut column was on screen, because the observer cannot fire until the panel has been laid out. A click listener re-measures two frames later, which covers the gap.

## v0.12.0 - 2026-09-19 "a graph that said he had stopped working"

The contribution card on the builds tab drew its grid from `/users/:u/events/public`. That endpoint is not a commit history. It is a truncated activity feed, it counts events rather than commits, it omits private repositories, and in practice it returned 47 records covering 26 days. The other 46 columns of a 52-week grid were blank by construction. The card was not reporting a quiet year; it was reporting the length of an API response.

The honest source is the calendar fragment GitHub serves at `github.com/users/:u/contributions`, which carries exact per-day counts for public and private work and needs no token. It also sends no CORS header, so a browser cannot read it. It is therefore fetched at the desk by `tools/build-contributions.mjs` and spliced into the page as static HTML, which has the side effect of putting the card in front of crawlers that do not run JavaScript — something the client-rendered version never was. Four unauthenticated API calls per pageview went away with it, along with the failure mode where the whole card silently vanished for anyone who had spent GitHub's 60-per-hour anonymous budget.

Two problems surfaced underneath that, both worth recording.

**The calendar disagrees with the commits API, and the calendar is the one that is wrong.** Adding a second email address to a GitHub account re-attributes past commits within the hour, but the contribution calendar is a cached aggregate that rebuilds on its own schedule, and no amount of asking from outside will hurry it. Eight days were short; one of them read zero against three commits that exist and have SHAs. So each day is now reconciled as the higher of the two sources. That can only ever raise a day to a number of commits that provably exist, it never invents one, and it collapses into a no-op the moment GitHub catches up, which is why it stays in permanently instead of being a patch someone has to remember to remove. Private repositories still come from the calendar, which is the only source for them.

**The grid was transposed, and it looked fine.** GitHub's fragment is seven `<tr>`, one per weekday, each holding 53 `<td>`, so reading it in document order gives every Sunday, then every Monday. Slicing that into sevens builds a column out of seven consecutive Sundays. The result still resembles a heatmap, and an existing guard that checked the grid starts on a Sunday passed it happily, because row-major order does begin on the first Sunday and end on the last Saturday. Caught by reading the `title` attributes inside a single column and noticing the dates were a week apart. Sorted by date now, with a guard that asserts consecutive days and refuses to render across a gap.

The greens are gone. Five greys, matching the rest of the site, with the intensity thresholds read back out of GitHub's own `data-level` attribute rather than invented, so the shading still agrees with the profile page.

Finally, the card updates itself. `.github/workflows/contributions.yml` re-snapshots daily and commits the result, which on a Pages repo is the deploy. It is the only automated job here and the only generator that gets one, because it is the only one whose input lives outside the repo.

## v0.11.2 - 2026-09-18 "a reference that pointed nowhere"

Search Console flagged an invalid object type for `mainEntity` on the press kit. The page declared itself a `ProfilePage` whose main entity was `{"@id": "https://danieluusitalo.com/#person"}`, a bare reference with no type. Google requires `mainEntity` on a `ProfilePage` to be a `Person` or an `Organization`, and an untyped reference is neither.

The reference itself was not wrong. It points at the canonical `Person` node, which is the right way to say "this page and the home page are about the same entity". The problem is that a validator resolves `@id` only within the graph of the page it is reading, and the press kit was the one page that referenced `#person` without also defining it. `writing.html` and `gallery.html` had carried a local `Person` node all along, which is why neither ever complained.

The press kit now carries the same lean node, in an `@graph` alongside the `ProfilePage`:

```json
{ "@type": "Person", "@id": "https://danieluusitalo.com/#person",
  "name": "Daniel Uusitalo", "url": "https://danieluusitalo.com/" }
```

Four properties, matching what the two generated pages already emit. No copy of the bio and no second `sameAs` list, because a description that lives in two files is a description that will eventually disagree with itself.

## v0.11.1 - 2026-09-18 "four profiles, six impostors"

Added Instagram, Facebook, YouTube and theorg to `sameAs`, bringing it to 16 entries. Each was confirmed by direct evidence rather than a matching handle: the Instagram profile links out to danieluusitalo.com, the Facebook intro lists The Hague and Monitor Deloitte and Aalto University, the YouTube channel description is his own bio verbatim, and the theorg entry sits under the 4impact capital organisation.

The handle pattern breaks on Facebook. His slug is `Daniel.Uusitalo`, not `danieljpuusitalo`, and the latter does not exist.

Six accounts belonging to other people with the same name were found and deliberately excluded. Two of them outrank the real ones in search, including the Instagram account that is the first result for his name plus the platform. A `sameAs` entry is an assertion that an account belongs to a person, so a plausible guess there is worse than an omission.

## v0.11.0 - 2026-09-18 "a sentence Google can actually read"

### The bio now says who he works for, in prose

The canonical description had a gap nobody noticed because the structured data hid it. `worksFor: 4impact capital` has been in the JSON-LD for months, but structured data is not what search engines excerpt for a person description. They excerpt readable prose, and the old description never named the employer:

> Daniel Uusitalo is a European venture capitalist and environmental activist. He writes about start-ups, artificial intelligence, resilience and climate tech across different platforms.

An occupation with no organisation attached to it. The new string opens with the full triple, subject and predicate and organisation in the first clause:

> Daniel Uusitalo is a venture capitalist at 4impact capital, where he invests in early-stage European software companies across the Nordics, DACH and Benelux. Born in Finland and based in The Hague, he is a Climate Reality Leader and writes about start-ups, artificial intelligence and climate tech.

"Environmental activist" moves out of the opening sentence. Two occupations in one clause split the signal, and "Climate Reality Leader" is a credential someone can verify where "environmental activist" is a self-description. It is still there, one sentence later.

This partly reverses v0.4.x and v0.5.0, which deliberately stripped the employer out of the descriptions to read person-first. Person-first still holds: Daniel is the grammatical subject and the page is about him, not the fund. The employer sits in the predicate because otherwise no readable sentence on the site connected the name to the organisation.

### The BIO panel lead paragraph is third person now

It read "I invest in early-stage European software founders" and had since the site was written. A person description is always third person, so first-person prose cannot be used as a source for one, which meant the most authoritative page on the site offered nothing to quote. The lead paragraph is now the canonical string verbatim, byte-identical to the meta, OG, Twitter and JSON-LD copies. The paragraphs after it stay in his voice, where the voice belongs.

Verified: the new paragraph survives a JavaScript-stripped read of `/`, which is what the non-Google crawlers see.

### Surfaces aligned

The canonical string now appears byte-identical in eight places across `index.html`, `press-kit.html` and `writing.html`. The role phrase "venture capitalist at 4impact capital" replaces "European venture capitalist and environmental activist" in the page-level descriptions of `writing.html`, `gallery.html`, `press-kit.html` and the README. The press kit full bio was rewritten to open with the same clause as the short one, and now mentions The Hague.

## v0.9.7 - 2026-09-12 "one array, four surfaces, and the projects nobody could crawl"

### EVENTS is now the only place a photograph is declared

`PHOTOS` is gone. Before this release the same photograph was described in three places: once in `EVENTS` for the event card, once in `PHOTOS` for the homepage gallery, and once by hand in `gallery.html` and again in `sitemap.xml`. Four copies of one fact, kept in sync by memory.

Every event now carries a `pics[]` with `src`, `alt` and an optional `cap` / `note` / `pos` / `sheet`, plus a `slug` and a `k` sort key. Three lists fall out of it: `EVENTS_SORTED`, `ARCHIVE` (every pic of every non-archived event, flattened, newest first) and `SHEET` (the 35mm contact strip, which is now `ARCHIVE.filter(p => p.sheet)` rather than a separate list). Adding a photograph is one array edit and one command.

`tools/build-gallery.mjs` writes `gallery.html` and the image block of `sitemap.xml` from that array, and `tools/lib.mjs` holds the helpers all the generators share. The generator validates rather than assumes: missing fields, a malformed `k`, a duplicate or non-URL-safe slug, an alt under five words, a `src` that is not on disk, a file listed twice, and orphan JPEGs in `photos/` that nothing references. Any of those stops the build.

### The archive is the superset now

`gallery.html` holds 24 photographs across 15 events, against 14 event cards on the homepage and 8 frames in the contact sheet. It is sorted by date of occurrence, newest first, and every figcaption carries a real `<time datetime>`. Every figure has its own anchor, so `gallery.html#techarena-zero-2026` is a link you can send someone, and the homepage lightbox caption now links through to it. Interview cards stay out: their images are article thumbnails, not photographs, and they belong to the writing archive.

### The audit: projects were invisible to every crawler except Google

A non-JavaScript read of `/` returned the whole BIO panel and the whole WORK panel as static text, which was the good news. It returned zero project names. The builds grid is built by `renderBuildCards()` inside two nested `display:none` containers, so Googlebot rendered it and the OpenAI, Anthropic and Perplexity crawlers saw an empty div. Writing had `writing.html` and events had `gallery.html`. Projects had nothing.

`tools/build-projects.mjs` now writes the seven curated cards into `index.html` as real HTML, byte-matching what the renderer produces from `BUILDS`. The browser clears it within milliseconds and renders the live version, which is ordinary progressive enhancement: the static copy is a faithful subset of the rendered one, never something shown only to crawlers. API-discovered repos are deliberately left out, because they change without anyone editing this repo and freezing them into the markup would only guarantee a stale claim. Static text on the homepage went from 5,713 to 7,522 characters.

### Photographs, for machines

Filenames are descriptive now, because the filename is itself an image-search signal: `contact-05.jpg` became `daniel-uusitalo-wef-davos-2025-delegation.jpg`. Every archive image carries `width`/`height` read straight out of the JPEG header, so the grid cannot shift as photos load, plus `loading="lazy"` and `decoding="async"`. Alt text describes what is visible in the frame and names him only where he is actually identifiable, because an alt is a factual claim and not a keyword slot.

`gallery.html` emits one `ImageObject` per visible figure with its caption, dimensions and place. It emits no `datePublished`: half these events are month-precision only and schema.org `Date` wants `YYYY-MM-DD`, so publishing one would mean inventing a day. The visible `<time datetime="2026-09">` carries the date instead, which is valid HTML and does not have to lie.

### Structured data plumbing

A `WebSite` node ties the four pages together and gives the site a name for search results; `writing.html`, `gallery.html` and `press-kit.html` now declare `isPartOf` against it rather than against the homepage's `WebPage`, which was the wrong parent. `gallery.html` restates a thin `Person` node: its 24 `ImageObject`s all point `about` at `#person`, an id defined on the homepage, and a validator handed that page alone saw 24 dangling references. `Person.email` was added, disclosing nothing that the `mailto:` link on the page did not already publish.

### Smaller things

`404.html` had a title and nothing else: no description, no Open Graph, no way out except the index. It now has all three, plus links to the three companion pages, so a broken link is no longer a dead end for a visitor or a crawler. It stays `noindex, follow` and still has no canonical, because a 404 has no canonical version of itself to point at.

The lightbox `<img>` had no `src` at all, which is invalid HTML that validators flag on every crawl; it now holds a 1x1 transparent GIF until a photo is opened. `#builds`, `#writing`, `#events` and `#community` work as deep links into the projects subtabs, which is what the archive pages and the footer point at. The bio photo stack looks its frames up in `ARCHIVE` by filename, so the Techarena portrait links to its archive entry like every other photograph and the press-kit portrait correctly does not.

The favicon's inline SVG is percent-encoded now. It sat in the `href` as raw markup, so every page began `data:image/svg+xml,<svg ...>` and any parser that finds tags by regex rather than by building a DOM closed the `<link>` early and read `">` as the first text on the page. Browsers were always fine, since the angle brackets were inside a quoted attribute; the parsers that were not are exactly the ones that read this site without running JavaScript. `<` and `>` are now `%3C` and `%3E`, which every browser accepts and no naive parser can trip over.

Em dashes and double hyphens are gone from `index.html`, `gallery.html`, `press-kit.html`, `writing.html`, `404.html` and `README.md`. En dashes stay in date ranges, where they are correct. `CLAUDE.md` carries the rule now, along with the `EVENTS` shape, the three generators and the requirement that any new client-rendered section gets a static mirror.

## v0.9.6 — 2026-09-12 "two events back, one city corrected"

Two entries added to `EVENTS`, which goes from 12 visible cards to 14. **Pitch Events at Antler Helsinki** (Nov 2024, Helsinki, investor jury) and the **Global Shapers Annual Summit 2022** (Geneva, delegate) — the latter dated from the summit itself, 2–4 September 2022. Neither carries a source link: the Antler sessions have no public page, and the Global Shapers card points at the Forum's standing meeting page rather than a 2022 archive.

**The Climate Reality entry was in the wrong city and the wrong month.** It read `SEP 2024 / HELSINKI, FI` while the CV row three panels up said "Trained by Al Gore in Rome" — a contradiction sitting in one file. The photo settles it: Italian slides, Al Gore on the screen. Corrected to `JUN 2024 / ROME, IT`, the 56th Climate Reality Leadership training, 28–30 June 2024. Note that `EVENTS` still has no date sort — unlike `WRITING`, it renders in raw array order, so both new entries were placed by hand.

`EVENT_CHECKLIST`: The Drop 2026 in Malmö is 15–16 September, not a single day. The `date` field is the event's *last* day, so the crossout now fires on the 17th rather than the 16th.

Both photos join `gallery.html` and the image sitemap, cropped to the 3:2 / 1600px / sub-200KB band the other event thumbnails sit in — the Antler source was 8816px and 9.2MB. The four copies of the gallery's page description were left alone: at ~220 characters they are already past what a search snippet will show, and lengthening the venue list to add two more names makes that worse, not better. The visible intro paragraph does name both.

## v0.9.5 — 2026-09-11 "the archive's schema was never valid"

`writing.html` exists for one reason: crawlers that don't run JavaScript see nothing on the homepage wire, so the archive is the static mirror that carries the articles and their structured data. Its structured data has been unparseable since v0.9.0.

The generator's `<!-- GEN:SCHEMA -->` markers sat *inside* the `<script type="application/ld+json">` tag, so every render put an HTML comment between the opening tag and the opening `{`. That is not valid JSON — `JSON.parse` and Python's `json` both reject it — which means the CollectionPage, the ItemList and all 21 Article nodes, 24 in total, were being discarded by any strict consumer. The markers now sit outside the tag and `build-writing.mjs` emits the `<script>` wrapper itself, which is what makes that placement possible.

Worth naming the reason it survived three releases: `--check` compares `writing.html` against what the generator would produce. Both were wrong in the same way, so it passed every time. A sync check is not a validity check, and `CLAUDE.md` now says so.

Also: `sitemap.xml` `lastmod` for `writing.html` moved to 2026-09-11.

## v0.9.4 — 2026-09-11 "Nordic Tech Week"

New EVENTS entry: **Nordic Tech Week 2026**, Stockholm, SPEAKER — the Mastercard Lighthouse fintech-and-impact panel at Volvo Studio Stockholm, 10 Sep 2026. It leads the grid, which goes from 11 cards to 12, and is named after the parent event rather than the session so it reads like every other card. The same photo opens `gallery.html`, whose intro list and four copies of the page description now name Stockholm's Nordic Tech Week alongside Tirana, Leipzig, Tampere and Davos.

The room photo was downscaled to the 1600px / sub-200KB band the other event thumbnails sit in — the source was 3000px and 4.4MB — and it is exactly 3:2, which is the ratio the gallery grid crops to. The Luma link is stored without its `?tk=` invite token: that token is per-recipient and does not belong in a public href.

## v0.9.3 — 2026-09-08 "contradiction sweep"

A full audit of every page, plus the public repo metadata, for claims that had gone stale or that contradict each other.

**Hard factual errors.** The Impact Loop "Scouting Nordic energy tech" interview was dated `NOV 2024` in `EVENTS` and `2025.11` in `WRITING` — one item, two years. Verified against the live article (3 Nov 2025); `EVENTS` was wrong and is corrected. The CV said "WEF **Annual Summit** 2025" while the same file's `EVENTS` said "WEF Annual **Meeting** 2025" — the Meeting is the real event. `DEMO_COMMITS`, which renders whenever the GitHub API is rate-limited, advertised "ship v0.5.1" on a v0.9.x site.

**Schema contradicting the page.** JSON-LD asserted present `memberOf` the WEF Global Shapers Community while the visible CV row said "Former" with an `□ archive` glyph, and the press kit said "(alumni)". Moved to `alumniOf`, which is schema-valid for a past organisational affiliation and keeps the entity link. (Care needed: `alumniOf` already existed for Aalto and Brunel — a second key would have silently dropped both.)

**Retired-claim sweep.** "One file / no build step / single file" removed from the source header, the footer, `README.md` and the project card; the card had also drifted to "three companion pages" while the file header listed four. The header claimed Google Fonts was the only dependency, omitting GoatCounter. `README.md` rewritten with a structure table and the generator workflow.

**Public repo metadata.** The site repo's GitHub description still read "One file, no build step" and its homepage pointed at the **old** `danieljpuusitalo.github.io` URL rather than the canonical domain — both fixed. The `nexus` repo description still read "Personal CRM desktop app", contradicting the site's own card; updated to the record layer.

**Labels vs content.** The EVENTS sub-note promised "interviews", but every interview in `EVENTS` is `archived:true` and filtered out of the grid — it now points at the writing archive, where they actually live. The contact-sheet label gains a link to `gallery.html`, mirroring how the writing sub-note links its archive. The "Side quests" card omitted Building, the single most load-bearing one on the page.

**Numbering and print.** Auto-discovered build cards seeded their index from key counts, including `skipApi` stubs that render nothing, so the visible sequence jumped PRJ/07 → PRJ/09; now seeded from the highest rendered number. The empty "COMMUNITY — IN DEVELOPMENT" tab was printing on the one-page CV.

**Companion pages** now share a consistent three-item cross-link nav; `writing.html` was previously orphaned, reachable only from the homepage. Its meta description omitted LinkedIn and GeekRoom, and its intro claimed a "full archive" of interviews after the Ladderworks entry was deliberately removed — now "selected". Press-kit bio word-count labels said 50 and 120 words for bios that are 38 and 110. Gallery geography omitted Germany while listing Leipzig. One image alt dropped the surname.

## v0.9.2 — 2026-09-08 "project copy, corrected and sharpened"

**Team Intelligence — questionnaire restored.** v0.9.1 over-corrected: the founder/team questionnaire (the team-scan lens, `/q/:slug` and `/i/:token`, scored by `packages/scan-scoring`) is real and operational, and removing it understated the platform. The original sentence's actual flaw was implying the questionnaire and the research pipeline feed one blended number — something the codebase explicitly forbids ("the scan lens and profiler lens never merge into one number"). Now framed as **dual-lens**: a scored questionnaire *alongside* the document-and-web evidence pipeline. Both lenses present, neither merged.

**OCS-Engine sharpened.** Reframed from "full-stack social automation" to an autonomous engine, naming the compliance linter, the human veto window, the KPI contract that re-weights the next cycle, and the 554-test suite running unattended. Every claim verified against the repo — still no Meta ads claim, because that integration does not exist, and still no version number, because the project has none.

**"This Website" was out of date.** "One HTML file" stopped being true the moment the companion pages landed; there are now three linked ones (`writing.html`, `press-kit.html`, `gallery.html`) plus a 404. Copy updated to "one hand-written HTML file plus three companion pages", and it now mentions the generated writing archive. The `single file` tag — which contradicted the new sentence — became `hand-written`.

## v0.9.1 — 2026-09-08 "date authority + project accuracy"

**Writing.** Removed the Ladderworks entry — same interview as the Nasdaq piece, weaker domain, so only the stronger surface is listed (the Ladderworks URL still lives on Wikidata P973). **Date is now the sole ordering authority**: `dkey()` normalises `"2026.09"` → `202609` and year-only `"2025"` → `202500` (sorting below every month of that year), and the wire, the ticker and the generated archive all render from `WRITING_SORTED`. Array order is now irrelevant — nothing can appear out of place again regardless of where a new entry is pasted. The generator validates date format and month range, failing loudly on a malformed date, and prints a non-fatal note if the source array itself is out of order. Also corrected the archived Nasdaq event card: dated 2025 when the article is March 2024, and pointed at the bare domain instead of the article.

**Projects.** Team Intelligence rewritten for accuracy — the old line claimed "questionnaires" (which merges two lenses the codebase deliberately keeps separate), "online footprint monitoring" (nothing is continuous; every scan is analyst-triggered) and "automated reference triangulation" (not a feature — the string appears nowhere in the source and it implies reference calls the tool never makes). Now describes what it does: document extraction, web/registry/domain verification, graded scores with confidence intervals. Nexus rewritten from "local-first personal CRM" to the conversation record layer it became after the September pivot, status LIVE → IN DEVELOPMENT, stack tags Electron/SQLite → React/TypeScript/Vite. OCS-Engine IN DEVELOPMENT → IN PRODUCTION with the publishing rail and KPI collector named. Card copy kept within the grid's existing length band.

**Architecture note.** `CLAUDE.md` now records Daniel's framing that "one file, no build step" is a marketing gimmick rather than a hard rule — the real test is maintainability. `This Website` copy adjusted accordingly ("no build step" → "no bundler").

## v0.9.0 — 2026-09-08 "one source of truth for writing"

Closes the drift risk v0.8.9 opened. `writing.html` is now **generated** from the `WRITING` array by `tools/build-writing.mjs`, so adding an article is one edit plus one command instead of two hand-edits that could silently disagree. Zero dependencies, no npm, no watcher — a maintenance script run by hand, not a build step; the site still deploys as plain static files. `--check` mode exits non-zero if the two files have drifted. `type` now drives the authored/about split declaratively (`OPED`/`COLUMN`/`BLOG`/`ARTICLE` → `author`; `INTERVIEW`/`QUOTED`/`FEATURE` → `about` + `Person.subjectOf`), and an unknown type makes the generator fail loudly rather than guess — miscategorising an interview as authored is both a factual and a schema error. Added optional `note` (clarifier under the title) and `lang` (emits `inLanguage`) fields. The Nasdaq and Ladderworks interviews, which existed only in the hand-written archive, are now in `WRITING` and therefore appear in the homepage wire too — 20 pieces to 22. Fixed a pre-existing sort bug: the May 2026 Startup Club interview sat between two January 2025 entries. Both Nasdaq URL forms (literal `:` and `%3A`) resolve; the encoded form is now used. Neither Nasdaq nor Ladderworks is labelled "original" — Ladderworks syndicates to Nasdaq, but the bylined dates run the other way (23 vs 29 Mar 2024), so each simply carries its own date and a cross-reference. Browser-verified, no console errors.

## v0.8.9 — 2026-09-08 "writing archive"

New companion page `writing.html` — a static, crawlable archive of all published writing. Reason: the homepage writing wire renders from a JS array into two nested `display:none` containers, so a crawler that doesn't execute JavaScript sees nothing (verified: a non-JS fetch of the live homepage returns zero article titles). Googlebot renders JS and was fine; the AI crawlers (OpenAI, Anthropic, Perplexity) execute none, so the whole corpus was invisible to them. Same pattern as `gallery.html` — a static mirror, not a build step. 22 pieces as visible HTML rows readable with CSS alone (deliberately no `opacity:0`+JS reveal, which would reproduce the original defect), split into 14 authored op-eds/columns and 8 interviews/commentary — a distinction the `WRITING` array never made. JSON-LD: `CollectionPage` → `ItemList` of thin `Article` nodes with `author` for authored work and `about` + `Person.subjectOf` for pieces about him; no `image`/`articleBody`, and every schema node maps 1:1 to a visible row. Surfaced two pieces missing from the wire entirely — the Nasdaq syndication and its Ladderworks original, labelled as such. Corrected the TechRound GCSE entry: it is a roundup by another author quoting Daniel among ten contributors, not his byline — retyped `FEATURE` → `QUOTED`. Linked from the footer and the writing sub-note; added to `sitemap.xml` and refreshed all `lastmod` dates (stale at 2026-08-14). Browser-verified, no console errors.

## v0.8.8 — 2026-09-08

Added "What the VC process actually looks like" (The Startup Club, 2026.09) to the writing wire — takes the LATEST badge and feeds the ticker automatically.

## v0.8.5 — 2026-08-19 "events grid + fund facts"

Events + builds + work polish. Event checklist: added "Nordic Tech Week 2026, Stockholm" (10–11 Sep 2026), placed chronologically between TechBBQ (Aug) and The Drop (Sep). Events grid: fixed uneven card heights — a two-line headline (e.g. "MACHN FESTIVAL 2026", "CLIMATE REALITY LEADERSHIP SUMMIT 2024") used to expand its box downward while single-line neighbours left empty space; now `.ev-grid` uses `align-items:stretch`, `.ev`/`.ev-body` are flex columns, `.ev h3` reserves `min-height:2.3em` (2 lines), and `.ev .role` pins to the bottom via `margin-top:auto` — every card in a row is equal height with the role tag bottom-aligned. Re-sorted EVENTS to strict reverse-chronological (most recent first) — fixes PitchXL 2025 (Jun) now sitting above Platform6 Stream Connect 2025 (Mar). Added optional per-event `pos` (object-position) support in the render; NODUS Talks `50% 78%` and Climate Reality Summit `50% 80%` crop lower in their thumbnails (same size, more of the bottom shown). Builds: removed em-dashes from descriptions (Team Intelligence / DD-Dev / OCS-Engine now use colons). Work/fund facts: PORTFOLIO 25+ → 23+ companies; removed the "NORDICS · €20M+ earmarked" row; added a "FUNDS · Fund I, Fund II" line under AUM. Browser-verified.

## v0.8.4 — 2026-08-14 "SEO sweep"

Entity/crawlability pass. Added `robots` meta `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` to index, gallery and press-kit — enables large image previews and full snippets in Google results. Completed the social-card set: Twitter title/description/image/image:alt/site, plus og:image:alt, og:site_name, og:locale and profile:first_name/last_name. JSON-LD Person strengthened: jobTitle now ["Venture Capitalist","Investor"], added hasOccupation (Occupation, Europe) and mainEntityOfPage → the WebPage node. Hero portrait alt enriched ("Daniel Uusitalo, European venture capitalist"). Sitemap lastmod refreshed to 2026-08-14 across all URLs.

## v0.8.3 — 2026-08-14

Content + polish batch. Mobile: hid the constellation's horizontal scrollbar (`scrollbar-width:none` + `::-webkit-scrollbar`), keeping drag-scroll and the "[ DRAG → ]" hint. Work/Affiliations: ArcticStartup → "Various Outlets" (+"across outlets"); Climate Reality → "Trained by Al Gore in Rome, member of the network."; WEF → "Former Global Shapers, Finnish Curator, Treasurer and sponsored attendee of the WEF Annual Summit 2025." Education: added MIT between Aalto and Brunel (type "Professional Program", subject "Digital Transformation", "Scholarship programme via Santander and MIT Professional Education"). Work/Themes: removed the bullet (`live`) from "Digital sovereignty" and "Physical AI". Builds: DD-Dev description genericized + shortened (dropped 4impact / internals) to "Document transfer and validation infrastructure for due diligence…"; OCS-Engine gains "used by health studios across NL". Browser-verified.

## v0.8.2 — 2026-08-14

De-duplicated the contact block. The bio panel had a "01 / CONTACT SHEET" email block (NO FORMS / email / socials) sitting above the "01 / GALLERY" photo strip, duplicating the footer contact. Removed the bio-panel one; the footer keeps the contact and adopts that block's format — heading now reads "[ CONTACT SHEET ]" with "NO FORMS. NO CALENDLY. JUST MAIL." on its own line (was the single-line "CONTACT / no forms, no calendly, just mail"). Bio panel now flows BIO → CONVICTION → GALLERY. Browser-verified.

## v0.8.1 — 2026-08-14

Browser-verified fixes to the v0.8.0 layout pass. Contact sheet: added `min-width:0` to `.frame` — `flex:0 0 200px` alone was overridden by the default `min-width:auto` (each image's intrinsic width floored the frame wider), so frames still rendered 246–311px and clipped on mobile; now uniform 200px (158px mobile). Bio grid: reverted the centered `justify-content:center` (which indented the text ~75px off the title's left edge and pulled the photos ~75px in from the right) back to an edge-aligned `1fr minmax(0,500px)` — text now flush-left with the title, portrait flush to the right edge, symmetric, mid-gap down from ~172px to ~92px. Verified in-browser (indent 0, photo-to-edge 0, frames uniform).

## v0.8.0 — 2026-08-14 "builds & polish"

Builds: renamed "4impact Data Room" → "DD-Dev" (description unchanged); added OCS-Engine (PRJ/06, "Full-stack social media automation for SMEs" — kept high-level, no client detail), This Website → PRJ/07. Performance: canvas dot-field draw loop optimized — precomputed per-dot twinkle phase, squared-distance gate (skip sqrt for the ~90% of dots outside the cursor radius), and `globalAlpha` + single `fillStyle` instead of a per-dot `rgba()` string (was ~180k string allocations/sec); identical visual, much lighter per frame. Layout: contact-sheet frames given a fixed width (200px desktop / 158px mobile) so thumbnails are uniform on desktop and no longer clip to the left edge on mobile. Bio grid recomposed — capped both columns and centered the pair (was `1.15fr .85fr` with a ~170px dead gutter between text and photos) so text sits beside the photos with balanced editorial margins.

## v0.7.9 — 2026-08-14

Restructured homepage JSON-LD into an `@graph` (WebPage → ImageObject → Person) for a stronger representative-image signal: the portrait is now a full `ImageObject` (1024×1052, contentUrl, caption) referenced by both `Person.image` and the WebPage's `primaryImageOfPage`. Improves eligibility for a Google result thumbnail. No visible-page change. (Title/OG already read "European Venture Capitalist" since v0.7.7 — confirmed no "Finnish Venture Capitalist" remains; factual Finland/nationality references kept.)

## v0.7.8 — 2026-08-13

Image sitemap expanded to help photos re-index under the new domain after the migration: gallery images completed from 5 → 7 (added both Davos 2025 photos), plus homepage portrait + Techarena photo; all lastmod refreshed to 2026-08-13. Gallery page identity text aligned person-first ("European venture capitalist"; dropped "4impact capital" from the meta/OG description and the Techarena alt).

## v0.7.7 — 2026-08-13

Homepage repositioned toward "European venture capitalist" and person-first framing. Title/OG title → "Daniel Uusitalo — European Venture Capitalist"; meta/OG/schema descriptions rewritten person-first (startups, AI, resilience, climate tech). Hero and bio copy generalized off the employer; "Day job" fact → "Venture capital". The WORK panel's 4impact fund-specs card is kept intact (it adds value); `worksFor: 4impact` retained as a factual schema field. No "Associate" anywhere — role reads "Investor" only.

## v0.7.6 — 2026-08-13

Press kit re-centered on Daniel as an independent investor rather than his employer. Short bio replaced with the canonical third-person bio ("European venture capitalist and environmental activist…"); full bio rewritten to lead with the person and mention 4impact capital for specificity (dropped fund mechanics — AUM/SFDR/LP/portfolio-name detail). Meta + OG descriptions repositioned to match.

## v0.7.5 — 2026-08-13

Enriched the JSON-LD Person schema for stronger entity signals: added `description` (canonical bio sentence), `memberOf` (WEF Global Shapers Community, The Climate Reality Project) and `homeLocation` (The Hague). All facts already present on-site, now machine-legible for search/knowledge-graph.

## v0.7.4 — 2026-08-13

Added Threads (threads.net/@danieljpuusitalo) to the JSON-LD sameAs array, matching the verified account set on the Gravatar profile.

## v0.7.3 — 2026-08-13

Entity/SEO: added the Gravatar profile (danieljpuusitalo.link) to the JSON-LD sameAs array, cross-linking the personal site with the Gravatar identity page that feeds Google's person entity. Pairs with off-site levers (Wikidata P856 official website → danieluusitalo.com; Gravatar website field → danieluusitalo.com).

## v0.7.2 — 2026-08-13 "custom domain"

Connected custom domain danieluusitalo.com (GoDaddy DNS → GitHub Pages, HTTPS enforced). Added CNAME file. Repointed all absolute site metadata from the old github.io/danieljpuusitalo/ URL to the apex domain: canonical + og:url + og:image across index.html, press-kit.html and gallery.html; JSON-LD url + image; robots.txt sitemap pointer; and every loc/image:loc in sitemap.xml. GitHub repo/profile links and api.github.com calls left untouched.

## v0.7.1 — 2026-08-13

Content update. Two new writing entries: SeedCue guest post "Someone else decides what your stack costs next year" (Aug 2026) and The Startup Club op-ed "Why the NO had nothing to do with your product" (Aug 2026), both dated 2026.08. New build card: 4impact Data Room (PRJ/02, IN DEVELOPMENT) — the checklist-driven virtual data room for material due diligence; remaining build cards renumbered to PRJ/03–06 in both BUILDS and BUILDS_OVERRIDES.

## v0.7.0 — 2026-07-07 "the audit"

Bug fixes, drift corrections, and design polish from a full-site audit. Machn Festival link fixed (was pointing at wrong organization). NYC constellation stop remapped into the shrunken viewBox. Startup Club date corrected to 2026. Print CSS now shows all subtab panels and reveal elements. Live builds sort order fixed (override group sorted by PRJ number). FloatNote-mac excluded from auto-discovered build cards. Sitemap.xml created (robots.txt was advertising a 404). Press kit restructured: heading de-duplicated, B/W headshot derivative added alongside color, canonical + OG tags, bio word count corrected. Event card grid no longer stretches short cards to match featured-card height. Subtab count contrast fixed. og:title aligned with page title. 404 page gains favicon. Skip-link target gains tabindex. Orphaned contact-01.jpg removed. Stale microcopy updated to present tense. CHANGELOG rebuilt from git history. CLAUDE.md rewritten to match current architecture. Version bumped across all three locations.

## v0.6.2 — 2026-07-07

Print stylesheet (clean A4 CV), custom 404 page, LICENSE, robots.txt with sitemap directive.

## v0.6.1 — 2026-07-07

Press kit as standalone page (press-kit.html) linked from footer. JSON-LD enriched with alumniOf, knowsAbout, jobTitle.

## v0.6.0 — 2026-07-07 "live builds"

Live GitHub API integration: public repos auto-populate BUILDS with stars, language tags, and push recency. BUILDS_OVERRIDES map lets editorial content win over API-generated cards. Static BUILDS array used as fallback when offline or rate-limited. Commit feed already live since v0.5.0.

## v0.5.5 — 2026-07-07

Design refinements D1–D12: viewBox tightened, vignette mask on constellation, feat-card spanning, contact-sheet photo swap, bio photo updates, community tab placeholder.

## v0.5.4 — 2026-07-07

Accessibility pass: all `--faint` text upgraded to `--dim` (4.79:1 contrast), ARIA roles and states on tab rows, roving tabindex + arrow-key navigation, focus trap in lightbox with restore, skip-link, focus-visible outlines.

## v0.5.3 — 2026-07-07

Correctness punch list: 10 bugs fixed including event-card double-fire, CEST timezone derivation, lightbox focus management, checklist auto-crossout logic, stale URLs.

## v0.5.2 — 2026-07-07

Photos compressed 29MB → 2.3MB. All images localized to `photos/` directory (no more Gravatar hotlinks). Lazy loading + async decoding on all images.

## v0.5.1 — 2026-07-07 "ship & be seen"

OG image (1200x630, in-identity), full meta tags (canonical, og:*, twitter:card), deploy prep. Constellation route map added to hero.

## v0.5.0 — 2026-07-07 "the flash field"

Full interaction layer, same palette and content. Canvas halftone dot-field across the whole page — the cursor acts as a flash beam (autonomous drift on touch devices). Custom viewfinder cursor (dot + lagging ring, difference-blend, snaps square over links, dashed brackets over photos). Shutter-wipe transition between tabs. Headlines develop like photographs (blur to sharp). NOW-rotator in the hero. Spotlight hover on cards. Photos carry a halftone screen that clears on hover. Contact-sheet frames sit askew and drag-scroll. Lightbox gains prev/next + arrow keys + counter. Giant outlined name marquee above the footer. Scroll exposure meter and day/week counter in the topbar. [D] toggles negative-film mode. Section number watermarks. All effects respect prefers-reduced-motion.

## v0.4.0 — 2026-07-06

Lightbox on every photo. Writing wire gains source-filter chips. 35mm contact-sheet strip on bio. [F] re-fires the camera flash. Viewfinder favicon, JSON-LD person schema, theme-color, aria-selected on tabs. CLAUDE.md added.

## v0.3.0 — 2026-07-06

De-komulainen'd: boot sequence replaced with camera-flash intro; bash labels replaced with bracketed editorial labels; terminal prompt replaced with EOF line; status glyphs changed to squares; footer rewritten; viewfinder corners on photos.

## v0.2.0 — 2026-07-06

Projects split into BUILDS / WRITING / EVENTS subtabs. Writing wire seeded with 12 verified pieces. Events cards with photos. Deal-funnel card removed. Hero shrunk. Ticker runs real headlines. Real links, career history, languages, constellation route.

## v0.1.0 — 2026-07-06

First MVP: black/white editorial + terminal accents, three tabs, demo commit feed, grain, ticker, photo placeholders.
