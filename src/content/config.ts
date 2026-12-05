import { defineCollection, z } from 'astro:content';

const articleBaseSchema = z.object({
  title: z.string(),
  description: z.string(),
  directAnswer: z.string(),
  category: z.string(),
  section: z.enum([
    'vpn-recommend',
    'ai-network',
    'streaming',
    'tutorials',
    'diagnostics',
    'news',
    'guides',
  ]),
  keywords: z.array(z.string()).default([]),
  publishedAt: z.string(),
  updatedAt: z.string(),
  author: z.string().default('GaoSuVPN 网络评测实验室'),
  readingTime: z.string().default('8 分钟'),
  featured: z.boolean().default(false),
  showBrandPortal: z.boolean().default(false),
  sources: z
    .array(
      z.object({
        label: z.string(),
        url: z.string(),
      })
    )
    .default([]),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
        category: z.string().optional(),
        relatedArticle: z.string().optional(),
      })
    )
    .default([]),
});

export const collections = {
  articles: defineCollection({
    type: 'content',
    schema: articleBaseSchema,
  }),
};
