import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const gardenCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/garden" }),
  schema: z.object({
    title: z.string(),
    status: z.enum(['seedling', 'budding', 'evergreen']),
    created: z.date(),
    updated: z.date().optional(),
    tags: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]), 
  }),
});

const showroomCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/showroom" }),
  schema: z.object({
    title: z.string(),
    description: z.string(), 
    techStack: z.array(z.string()),
    publishDate: z.date(),
    heroImage: z.string().optional(), 
    liveDemo: z.string().url().optional(),
    githubRepo: z.string().url().optional(),
  }),
});

export const collections = {
  'garden': gardenCollection,
  'showroom': showroomCollection,
};