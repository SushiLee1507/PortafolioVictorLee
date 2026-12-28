import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// El id de cada proyecto es "idioma/carpeta", por ejemplo "es/soundboard-mic".
const proyectos = defineCollection({
  loader: glob({
    base: './src/content/proyectos',
    pattern: '*/*/index.md',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string().max(80), // una frase corta
      date: z.coerce.date(),
      stack: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      cover: image(),
      coverAlt: z.string(),
      demo: z.union([z.url(), z.string().startsWith('/')]).optional(),
      repo: z.url().optional(),
    }),
});

export const collections = { proyectos };
