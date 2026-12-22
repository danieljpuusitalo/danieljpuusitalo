#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════════
   build-sitemap.mjs / keep each <lastmod> in sitemap.xml honest

   Google only uses <lastmod> when it is consistently accurate, and says
   a significant update is one to the main content, the structured data
   or the links. Those dates used to be typed by hand and went stale, so
   this script fingerprints exactly those parts of every page listed in
   the sitemap. When a fingerprint moves, the page's date becomes today.

   Reads : every page with a <loc> in sitemap.xml
   Writes: sitemap.xml                <lastmod> values only
           tools/sitemap-dates.json   fingerprint + date per page

   Not counted as an update: styles, scripts, comments, icons, the
   contribution heatmap (a bot rewrites it every six hours), and the
   version and deploy date the homepage prints about itself.

   Run it LAST, after the other generators:

     node tools/build-sitemap.mjs           update the dates
     node tools/build-sitemap.mjs --check   exit 1 if a page changed
                                            and its date did not

   No dependencies. A maintenance script you run by hand, NOT a build
   step; the site still deploys as plain static files.
   ═══════════════════════════════════════════════════════════════════ */

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readArray, die } from './lib.mjs';

const TOOLS = dirname(fileURLToPath(import.meta.url));
const ROOT = join(TOOLS, '..');
const SITEMAP = join(ROOT, 'sitemap.xml');
const DATES = join(TOOLS, 'sitemap-dates.json');
const SITE = 'https://danieluusitalo.com/';

/* ── what counts as the page ───────────────────────────────────────── */
export function fingerprint(root, page) {
  const file = join(root, page);
  const raw = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
    .replace(/<!-- GEN:CONTRIB -->[\s\S]*?<!-- \/GEN:CONTRIB -->/g, '');

  const schema = [...raw.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
    .map((m) => JSON.parse(m[1]));

  const html = raw
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[\s\S]*?<\/style>/gi, '');
  const body = (html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i) || [])[1];
  if (body === undefined) die(`${page}: no <body> found.`);

  const parts = {
    title: (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1],
    description: (html.match(/<meta name="description" content="([^"]*)"/i) || [])[1],
    text: body.replace(/<[^>]+>/g, ' ')
      .replace(/V\d+\.\d+\.\d+ \/ DEPLOYED \d{4}\.\d{2}\.\d{2}/g, '')
      .replace(/PERSONAL SITE \/ V\d+\.\d+\.\d+/g, '')
      .replace(/\s+/g, ' ').trim(),
    links: [...body.matchAll(/<a\b[^>]*\bhref="([^"]*)"/gi)].map((m) => m[1]),
    images: [...body.matchAll(/<img\b[^>]*>/gi)].map(([t]) =>
      ['src', 'alt'].map((k) => (t.match(new RegExp(`\\s${k}="([^"]*)"`)) || [])[1])),
    schema,
  };
  /* The homepage renders these three in the browser, so they are its
     content even though they sit inside a script. */
  if (page === 'index.html') {
    parts.data = ['WRITING', 'EVENTS', 'BUILDS'].map((n) => readArray(file, n));
  }
  return createHash('sha256').update(JSON.stringify(parts)).digest('hex').slice(0, 16);
}

function main() {
  const check = process.argv.includes('--check');
  const old = existsSync(DATES) ? JSON.parse(readFileSync(DATES, 'utf8')) : {};
  const d = new Date();
  const today = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');

  const dates = {}, moved = [];
  const before = readFileSync(SITEMAP, 'utf8');
  const after = before.replace(/<url>[\s\S]*?<\/url>/g, (block) => {
    const loc = (block.match(/<loc>([^<]*)<\/loc>/) || [])[1];
    if (!loc || !loc.startsWith(SITE)) die(`sitemap.xml: unexpected <loc> ${loc}.`);
    const page = loc.slice(SITE.length).replace(/(^|\/)$/, '$1index.html');   // fi/ -> fi/index.html
    if (!existsSync(join(ROOT, page))) die(`sitemap.xml lists ${loc}, but ${page} does not exist.`);
    const was = block.match(/<lastmod>([^<]*)<\/lastmod>/);
    if (!was) die(`sitemap.xml: ${loc} has no <lastmod>.`);

    const hash = fingerprint(ROOT, page);
    const date = old[page] && old[page].hash === hash ? old[page].date : today;
    dates[page] = { hash, date };
    if (!old[page] || old[page].hash !== hash) moved.push(`${page}: content changed since ${old[page] ? old[page].date : 'never recorded'}`);
    else if (was[1] !== date) moved.push(`${page}: sitemap.xml says ${was[1]}, last content change was ${date}`);
    return block.replace(was[0], `<lastmod>${date}</lastmod>`);
  });

  const n = Object.keys(dates).length;
  if (check) {
    if (moved.length) die(`sitemap dates are out of date:\n    ${moved.join('\n    ')}\n    Run: node tools/build-sitemap.mjs`);
    console.log(`\n  ✓ sitemap dates match the pages (${n} pages).\n`);
    return;
  }
  writeFileSync(SITEMAP, after);
  writeFileSync(DATES, JSON.stringify(dates, null, 2) + '\n');
  console.log(moved.length ? `\n  ✓ sitemap dates updated:\n    ${moved.join('\n    ')}\n`
                           : `\n  = sitemap dates already up to date (${n} pages).\n`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
