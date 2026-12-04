// Makes public/og-image.png (the preview shown when the site is shared) and
// public/apple-touch-icon.png. Run with: npm run images
// Re-run it if the tagline or colours change. Uses the Playwright browser.

import { createRequire } from 'node:module';
// Playwright isn't a dependency of the site; install it once with `npx playwright install chromium` if needed.
const { chromium } = createRequire(import.meta.url)('playwright');
import fs from 'node:fs';
import path from 'node:path';

// Fonts are embedded as data URLs (a blank page can't load local files).
const font = (pkg, file) =>
  'data:font/woff2;base64,' +
  fs.readFileSync(path.resolve('node_modules/@fontsource', pkg, 'files', file)).toString('base64');

const css = `
@font-face { font-family: Domine; font-weight: 700; src: url(${font('domine', 'domine-latin-700-normal.woff2')}); }
@font-face { font-family: 'Nunito Sans'; font-weight: 700; src: url(${font('nunito-sans', 'nunito-sans-latin-700-normal.woff2')}); }
* { margin: 0; box-sizing: border-box; }
body { background: #FAF7F0; color: #1F3A5F; }
`;

const og = `<style>${css}
.card { width: 1200px; height: 630px; padding: 80px 90px; display: flex; flex-direction: column; justify-content: space-between; border-top: 24px solid #F2B84B; }
.mark { font: 700 44px Domine; display: inline-block; border-bottom: 8px solid #F2B84B; padding-bottom: 6px; align-self: flex-start; }
h1 { font: 700 84px/1.12 Domine; max-width: 900px; }
.foot { font: 700 32px 'Nunito Sans'; display: flex; align-items: center; gap: 18px; }
.desk { width: 72px; height: 72px; }
</style>
<div class="card">
  <span class="mark">Second Desk</span>
  <h1>An extra helper in every classroom.</h1>
  <div class="foot">${desk('desk')}<span>Second Desk at U of T</span></div>
</div>`;

const icon = `<style>${css} body { background: transparent; }</style>${desk('icon', 180)}`;

function desk(cls, size) {
  const dim = size ? `width="${size}" height="${size}"` : '';
  return `<svg class="${cls}" ${dim} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="${size ? 0 : 14}" fill="#1F3A5F"/><rect x="12" y="28" width="40" height="8" rx="2" fill="#F2B84B"/><rect x="16" y="36" width="5" height="16" rx="1" fill="#F2B84B"/><rect x="43" y="36" width="5" height="16" rx="1" fill="#F2B84B"/></svg>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(og);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og-image.png' });
await page.setViewportSize({ width: 180, height: 180 });
await page.setContent(icon);
await page.screenshot({ path: 'public/apple-touch-icon.png', omitBackground: false });
await browser.close();
console.log('Wrote public/og-image.png and public/apple-touch-icon.png');
