import { config, schoolName, schoolShortName, schoolDescription } from '../config';

/** Link to a page on this site, respecting the deploy base path. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}${clean.endsWith('/') ? '' : '/'}` : `${base}/`;
}

/** The school as it may be named publicly, following config.showSchoolName. */
export function school(): string {
  return config.showSchoolName ? `${schoolName}, ${schoolDescription}` : schoolDescription;
}

/**
 * Words in content files that are filled in from config.ts:
 *   {school}     the partner school (follows showSchoolName)
 *   {theSchool}  "John Polanyi Collegiate Institute", or "the school" while it can't be named
 *   {atSchool}   " at John Polanyi", or nothing while it can't be named
 *   {vscCost}  what the Vulnerable Sector Check costs volunteers
 */
export function fill(text: string, { html = false } = {}): string {
  const safe = (v: string) => (html ? escapeHtml(v) : v);
  return text
    .replaceAll('{school}', safe(school()))
    .replaceAll('{theSchool}', safe(config.showSchoolName ? schoolName : 'the school'))
    .replaceAll('{atSchool}', safe(config.showSchoolName ? ` at ${schoolShortName}` : ''))
    .replaceAll('{vscCost}', safe(config.vscCost));
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

export const mailto = () => `mailto:${config.email}`;

/** True while a config value is still a [BRACKETED PLACEHOLDER]. */
export const isPlaceholder = (value: string) => /^\[.*\]$/.test(value.trim());

export const hasStats = () => Object.values(config.stats).some((n) => n > 0);
