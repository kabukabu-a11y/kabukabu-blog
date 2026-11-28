import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    date: z.coerce.date(),
    category: z.enum(['guide', 'review']),
    type: z.enum(['guide', 'review', 'log']),
    tags: z.array(z.string()).default([]),
    likes: z.number().optional(),
    noteUrl: z.string().optional(),
    draft: z.boolean().default(true),
    unlisted: z.boolean().default(false),
  }),
});

export const collections = { blog };
