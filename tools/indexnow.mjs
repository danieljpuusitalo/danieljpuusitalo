/* ═══════════════════════════════════════════════════════════════════
   indexnow.mjs - tell Bing and the other IndexNow engines what changed.
   Google does not take part; it reads sitemap.xml.

     node tools/indexnow.mjs              pages whose <lastmod> is the newest one
     node tools/indexnow.mjs --all        every page in sitemap.xml
     node tools/indexnow.mjs --dry-run    print the list, send nothing

   Run it by hand AFTER a push is live, never before: the engines fetch
   the pages straight away. The key is public by design. It is the
   <32 hex>.txt file in the site root, and it only proves that whoever
   sends the ping can also publish to the domain. Zero dependencies.
   ═══════════════════════════════════════════════════════════════════ */

import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { die } from './lib.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const unknown = args.filter((a) => !['--all', '--dry-run'].includes(a));
if (unknown.length) die(`Unknown option: ${unknown.join(' ')}`);

const keys = readdirSync(ROOT).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (keys.length !== 1) die(`Expected one <32 hex>.txt key file in the site root, found ${keys.length}.`);
const key = keys[0].slice(0, -4);
if (readFileSync(join(ROOT, keys[0]), 'utf8').trim() !== key) die(`${keys[0]} must contain its own name.`);

const pages = [...readFileSync(join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, u]) => ({
  loc: u.match(/<loc>([^<]+)<\/loc>/)?.[1],
  mod: u.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
}));
if (!pages.length || pages.some((p) => !p.loc || !p.mod)) die('sitemap.xml: every <url> needs a <loc> and a <lastmod>.');

const newest = pages.map((p) => p.mod).sort().at(-1);
const urlList = pages.filter((p) => args.includes('--all') || p.mod === newest).map((p) => p.loc);
console.log(urlList.map((u) => `  ${u}`).join('\n'));
if (args.includes('--dry-run')) process.exit(0);

const { origin, host } = new URL(pages[0].loc);
const keyLocation = `${origin}/${keys[0]}`;
const live = await fetch(keyLocation);
if (!live.ok || (await live.text()).trim() !== key) die(`${keyLocation} is not live yet (HTTP ${live.status}). Push first.`);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation, urlList }),
});
if (res.status !== 200 && res.status !== 202) die(`IndexNow answered HTTP ${res.status}: ${await res.text()}`);
console.log(`\n  ✓ ${urlList.length} URL(s) sent, HTTP ${res.status}${res.status === 202 ? ' (received, key check pending)' : ''}\n`);
