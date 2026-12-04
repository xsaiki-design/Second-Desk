// Makes QR codes for posters and flyers, from the links in src/config.ts.
// Run with: npm run qr      (files go in qr-codes/, which is not part of the website)
// Links that are still [PLACEHOLDERS] are skipped.
//
// Usage: npm run qr -- https://your-site-url/   to also make a QR code for the website.

import QRCode from 'qrcode';
import fs from 'node:fs';

const config = fs.readFileSync('src/config.ts', 'utf8');
const value = (key) => config.match(new RegExp(`${key}: '([^']*)'`))?.[1] ?? '';
const isPlaceholder = (v) => !v || /^\[.*\]$/.test(v.trim());

const targets = {
  'volunteer-form': value('volunteerFormUrl'),
  'teacher-form': value('teacherFormUrl'),
  instagram: value('instagramUrl'),
  website: process.argv[2] ?? '',
};

fs.mkdirSync('qr-codes', { recursive: true });
for (const [name, url] of Object.entries(targets)) {
  if (isPlaceholder(url)) {
    console.log(`skip  ${name} (no link yet)`);
    continue;
  }
  const opts = { margin: 2, color: { dark: '#1F3A5F', light: '#FFFFFF' }, errorCorrectionLevel: 'M' };
  await QRCode.toFile(`qr-codes/${name}.svg`, url, { ...opts, type: 'svg' });
  await QRCode.toFile(`qr-codes/${name}.png`, url, { ...opts, width: 1200 });
  console.log(`made  qr-codes/${name}.svg and .png -> ${url}`);
}
