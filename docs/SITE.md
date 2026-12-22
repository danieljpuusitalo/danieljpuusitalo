# danieluusitalo.com

Personal website of Daniel Uusitalo, venture capitalist at 4impact capital. Hand-written static site deployed on GitHub Pages at [danieluusitalo.com](https://danieluusitalo.com).

Black and white editorial identity, a halftone dot field that follows the pointer, negative-film mode. No framework, no bundler. External requests: Google Fonts, cookieless GoatCounter analytics and the public GitHub API.

## Structure

`index.html` holds the whole main page: CSS, HTML, JS and data in a single file. Alongside it sit six companion pages:

| File | Purpose |
|------|---------|
| `index.html` | The main site |
| `writing.html` | Writing archive, **generated** from `WRITING` |
| `press-kit.html` | Press kit: headshots, bios, speaking topics |
| `gallery.html` | Photo archive, **generated** from `EVENTS` |
| `404.html` | Custom error page |
| `fi/index.html`, `sv/index.html` | Short profile in Finnish and Swedish |

## Run locally

Open `index.html` in a browser. No install, no bundler.

## Edit content

All content lives in JS arrays at the bottom of `index.html`: `WRITING`, `EVENTS`, `BUILDS`. Edit the arrays, run the matching script below, refresh the browser. Full conventions in [CLAUDE.md](../CLAUDE.md).

Writing is ordered by date, not by array position; paste a new entry anywhere and it lands correctly.

## Regenerate the static pages

The dynamic sections are drawn by JavaScript, which many crawlers do not run. Small scripts therefore write static copies from the same arrays:

```sh
node tools/build-writing.mjs    # after editing WRITING
node tools/build-gallery.mjs    # after editing EVENTS or adding photos
node tools/build-projects.mjs   # after editing BUILDS
node tools/build-css.mjs        # after editing tools/base.css
node tools/build-sitemap.mjs    # last, after any of the above
```

Add `--check` to any of them to compare without writing; it exits 1 if a page is out of date. Zero dependencies. They are run by hand, not a build step: the site deploys as plain static files.

After a push is live, `node tools/indexnow.mjs` tells Bing and the other IndexNow engines which pages changed.

## Deploy

Hosted via GitHub Pages from the `master` branch root. Pushes to `master` deploy automatically.

## Keys

`1` `2` `3` tabs | `G` grid | `F` flash | `D` negative mode | `<` `>` lightbox nav | `Esc` close
