// Checks the built site against the brief's acceptance criteria.
// Run with: npm run check
// It builds the site several times with different settings in src/config.ts,
// then puts config.ts back exactly as it was.

import { execSync } from 'node:child_process';
import fs from 'node:fs';

const CONFIG = 'src/config.ts';
const PAGES = ['', 'how-it-works', 'volunteer', 'teachers', 'about', 'contact'];
const SCHOOL = 'John Polanyi Collegiate Institute';
const original = fs.readFileSync(CONFIG, 'utf8');
const logo = 'public/logo.svg';
const hadLogo = fs.existsSync(logo);
let failures = 0;

const ok = (cond, msg) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`);
  if (!cond) failures++;
};

function build(edit = (s) => s) {
  fs.writeFileSync(CONFIG, edit(original));
  const out = execSync('npx astro build 2>&1', { encoding: 'utf8' });
  const html = Object.fromEntries(
    PAGES.map((p) => [p || 'home', fs.readFileSync(`dist/${p ? p + '/' : ''}index.html`, 'utf8')]),
  );
  return { out, html, all: Object.values(html).join('\n') };
}

const set = (key, value) => (s) => s.replace(new RegExp(`(${key}: )[^,\\n]+`), `$1${value}`);

try {
  // 1. Default settings
  const a = build();
  ok(!/warn|error/i.test(a.out.replace(/\[build\] Complete!/g, '')), 'build has no errors or warnings');
  ok(Object.keys(a.html).length === 6, 'all six pages built');

  for (const [name, html] of Object.entries(a.html)) {
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    ok(h1 === 1, `${name}: exactly one h1`);
    ok(/<header/.test(html) && /<main/.test(html) && /<footer/.test(html) && /<nav/.test(html), `${name}: landmarks`);
    ok(/class="skip-link" href="#main"/.test(html), `${name}: skip link`);
  }

  ok(!/<script/i.test(a.all), 'no scripts at all in the built pages');
  ok(!/<(link|img|iframe)[^>]+(src|href)="https?:\/\/(?!localhost)/i.test(a.all), 'no third-party assets (fonts are self-hosted)');
  ok(!/document\.cookie|google-analytics|gtag|googletagmanager|plausible|fbq\(/i.test(a.all), 'no cookies, analytics or trackers');
  ok(!new RegExp(SCHOOL).test(a.all), 'school name hidden while showSchoolName is false');
  ok(/a TDSB high school in Toronto/.test(a.html.volunteer) && /a TDSB high school in Toronto/.test(a.html['how-it-works']), 'volunteer and how-it-works pages say "a TDSB high school in Toronto"');
  ok(!/Co-Curricular Record/.test(a.all), 'recognition line hidden while showRecognition is false');
  ok(!/class="stats"/.test(a.html.home), 'stats strip hidden while all stats are 0');
  ok(/<ol class="steps steps-nine"/.test(a.html['how-it-works']), 'volunteer steps are a real ordered list');
  ok((a.html['how-it-works'].match(/<li class="step"/g) || []).length === 12, 'how it works shows 9 + 3 steps');
  ok(!/class="step-arrow"(?![^>]*aria-hidden="true")/.test(a.all), 'every step arrow is aria-hidden');
  ok((a.html.volunteer.match(/<details>/g) || []).length === (fs.readFileSync('src/content/volunteer.md', 'utf8').match(/- question:/g) || []).length, 'FAQ uses <details> (one per question)');
  const formLabel = /on (Microsoft|Google) Forms( \(link coming soon\))?<\/(a|span)>/;
  ok(formLabel.test(a.html.volunteer) && formLabel.test(a.html.teachers), 'form links say where they go');
  ok(!/href="\[|href="mailto:\[/.test(a.all), 'no broken links to [PLACEHOLDERS]');
  ok(/U of T email/.test(a.html.volunteer), 'volunteer page says to apply with a U of T email');
  ok(!/John Polanyi|JPCI/.test(a.all), 'no school name or JPCI anywhere while showSchoolName is false');
  ok(!/\d{6}TPS[A-Z0-9]+/.test(a.all), 'no TDSB police check code on the site (it is shared with TAs privately)');
  ok(/TDSB email/.test(a.html.teachers), 'teachers page says to request with a TDSB email');
  ok(fs.existsSync('dist/404.html') && /Page not found/.test(fs.readFileSync('dist/404.html', 'utf8')), '404 page built');
  ok((fs.readFileSync('dist/sitemap.xml', 'utf8').match(/<loc>/g) || []).length === 6, 'sitemap lists the six pages');
  ok(Object.values(a.html).every((h) => /property="og:image"/.test(h)), 'every page has a share preview image');
  ok(/related to a student(&#39;|')s safety, please contact the school directly\./.test(a.html.contact), 'contact page has the safety line');

  // 2. Changing one link in config.ts updates every page that uses it
  const b = build((s) => set('volunteerFormUrl', "'https://example.org/test-volunteer-form'")(set('email', "'test@example.org'")(s)));
  ok((b.html.volunteer.match(/href="https:\/\/example\.org\/test-volunteer-form"/g) || []).length === 2, 'new volunteer form URL on the volunteer page (both buttons)');
  ok(/href="https:\/\/example\.org\/test-volunteer-form"/.test(b.html.contact), 'new volunteer form URL on the contact page');
  ok(Object.values(b.html).every((h) => h.includes('mailto:test@example.org')), 'new email in every page footer');
  ok(/<a class="button" href="https:\/\/example\.org\/test-volunteer-form">Apply now on Microsoft Forms<\/a>/.test(b.html.volunteer), 'filled-in form link becomes a real button');
  ok(!b.all.includes('[VOLUNTEER FORM URL]'), 'old volunteer form placeholder gone everywhere');

  ok(!/<img[^>]+logo\.svg/.test(a.html.home), 'text wordmark while there is no logo.svg');

  // 3. Flags and stats on (and a stand-in logo)
  if (!hadLogo) fs.writeFileSync(logo, '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>');
  const c = build((s) =>
    set('showSchoolName', 'true')(set('showRecognition', 'true')(set('volunteersPlaced', '12')(set('vscCost', "'Free <b>& quick'")(s)))),
  );
  ok(c.html.volunteer.includes(`${SCHOOL}, a TDSB high school in Toronto`) && c.html['how-it-works'].includes(SCHOOL), 'school name shown when showSchoolName is true');
  ok(/Co-Curricular Record/.test(c.html.about), 'recognition line shown when showRecognition is true');
  ok(/please contact John Polanyi Collegiate Institute directly/.test(c.html.contact), 'safety line names the school when showSchoolName is true');
  ok(/class="stats"/.test(c.html.home), 'stats strip shown when a stat is above 0');
  ok(c.html.volunteer.includes('Free &lt;b&gt;&amp; quick'), 'config text is escaped safely in Markdown pages');
  ok(/<img[^>]+logo\.svg/.test(c.html.home), 'public/logo.svg replaces the wordmark when it exists');
} finally {
  fs.writeFileSync(CONFIG, original);
  if (!hadLogo && fs.existsSync(logo)) fs.rmSync(logo);
  execSync('npx astro build', { stdio: 'ignore' });
}

// Remaining placeholders, so the club knows what's left before launch
const left = [...new Set([...original.matchAll(/'(\[[^\]]+\])'/g)].map((m) => m[1]))];
const flags = ['showSchoolName', 'showRecognition'].filter((f) => new RegExp(`${f}: false`).test(original));
console.log(`\nStill to fill in (src/config.ts): ${[...left, ...flags.map((f) => `${f} is off`)].join(' · ') || 'nothing'}`);

console.log(failures ? `\n${failures} check(s) failed` : '\nAll checks passed');
process.exit(failures ? 1 : 0);
