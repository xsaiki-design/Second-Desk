import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const item = z.object({ title: z.string(), text: z.string().default('') });

// One Markdown file per page in src/content/. The fields below are the
// front matter each file may use; the text after the front matter is the
// page's main body.
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    heading: z.string(),
    intro: z.string().optional(),
    cards: z.array(item).optional(),
    statsHeading: z.string().optional(),
    statLabels: z
      .object({ volunteersPlaced: z.string(), hours: z.string(), teachers: z.string() })
      .optional(),
    sections: z.record(z.string(), z.string()).optional(),
    volunteerSteps: z.array(item).optional(),
    teacherSteps: z.array(item).optional(),
    doList: z.array(z.string()).optional(),
    dontList: z.array(z.string()).optional(),
    groundRules: z.array(z.string()).optional(),
    faq: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
    clearance: z.string().optional(),
    clearanceSteps: z.array(z.string()).optional(),
    recognition: z.string().optional(),
    safety: z.string().optional(),
    closing: z.string().optional(),
  }),
});

export const collections = { pages };
