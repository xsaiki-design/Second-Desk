import { getEntry } from 'astro:content';
import { fill } from './site';

/** Load one page's Markdown file from src/content/. */
export async function page(id: string) {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`src/content/${id}.md is missing`);
  return {
    data: entry.data,
    /** The body as HTML, with {school} and other config words filled in. */
    html: fill(entry.rendered?.html ?? '', { html: true }),
  };
}
