import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    order: z.number(),
    eyebrow: z.string(),
    title: z.string(),
    subtitleKo: z.string(),
    summary: z.string(),
    themes: z.array(z.string()),
    exampleKo: z.string(),
    exampleEn: z.string(),
    methods: z.array(z.string()),
    status: z.enum(['active', 'exploring']).default('active'),
    draft: z.boolean().default(false),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    category: z.string().default('Note'),
    summary: z.string(),
    authors: z.array(z.string()),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date().nullable().optional(),
    readingTime: z.string().optional(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(true),
  }),
});

export const collections = { research, notes };
