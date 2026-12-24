// Renders each card's front as a WebP picture for the RSS feed.
// Usage: build the site first (bundle exec jekyll build), then
//   CHROME=/path/to/chrome node tools/render-cards.mjs [slug ...]
// With no slugs it renders every card. Output: assets/cards/<slug>.webp
import { createServer } from 'node:http';
import { readFile, readdir, mkdir } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import puppeteer from 'puppeteer-core';

const root = new URL('..', import.meta.url).pathname;
const site = join(root, '_site');
const base = '/map-room';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.xml': 'application/xml' };

const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!p.startsWith(base)) { res.writeHead(404).end(); return; }
  p = normalize(p.slice(base.length)).replace(/^(\.\.[/\\])+/, '');
  if (p.endsWith('/')) p += 'index.html';
  try {
    const body = await readFile(join(site, p));
    res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

let slugs = process.argv.slice(2);
if (!slugs.length) slugs = (await readdir(join(root, '_cards'))).filter(f => f.endsWith('.md') && f !== 'README.md').map(f => f.replace(/\.md$/, ''));

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--font-render-hinting=none'],
});
const page = await browser.newPage();
await page.setViewport({ width: 700, height: 1400, deviceScaleFactor: 1.5 });
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
await mkdir(join(root, 'assets/cards'), { recursive: true });
for (const slug of slugs) {
  await page.goto(`http://127.0.0.1:${port}${base}/cards/${slug}/#all`, { waitUntil: 'networkidle0' });
  await page.evaluateHandle('document.fonts.ready');
  // A ground-coloured margin round the card, as in the mock-up.
  await page.addStyleTag({ content: '.card-stage{padding:24px;background:#DCD6C8;width:648px;margin:0 auto}' });
  const el = await page.$('.card-stage');
  await el.screenshot({ path: join(root, 'assets/cards', `${slug}.webp`), type: 'webp', quality: 80 });
  console.log('rendered', slug);
}
await browser.close();
server.close();
