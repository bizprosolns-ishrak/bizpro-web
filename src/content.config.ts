import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    category: z.string(),
    readTime: z.string(),
    author: z.string().default('BizProSolution Editorial Team'),
    draft: z.boolean().default(false),
  }),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    industry: z.string(),
    services: z.array(z.string()),
    publishDate: z.coerce.date(),
    published: z.boolean().default(false),
    clientApproved: z.boolean().default(false),
  }),
});

export const collections = {
  blog,
  'case-studies': caseStudies,
};
