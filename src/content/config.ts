import { defineCollection, z } from 'astro:content';

const papers = defineCollection({
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    year: z.number(),
    pdf: z.string().url().optional(),
    code: z.string().url().optional(),
    project: z.string().url().optional(),
    poster: z.string().url().optional(),
    tldr: z.string().optional(),
    abstract: z.string().optional(),
    date: z.coerce.date(), // 用于同一年内的二级排序
  }),
});

const games = defineCollection({
  schema: z.object({
    title: z.string(),
    cover: z.string(),
    platform: z.string(),
    year: z.number(),
    link: z.string().url().optional(),
    video: z.string().url().optional(),
    description: z.string(),
    role: z.string().optional(),
    date: z.coerce.date(),
    // —— 中文版本可选覆盖字段（不写则 fallback 到英文版）——
    title_zh: z.string().optional(),
    platform_zh: z.string().optional(),
    description_zh: z.string().optional(),
    role_zh: z.string().optional(),
  }),
});

const volunteers = defineCollection({
  schema: z.object({
    title: z.string(),
    image: z.string(),
    time: z.string(),
    description: z.string(),
    date: z.coerce.date(), // 用于排序
    // —— 中文版本可选覆盖字段（不写则 fallback 到英文版）——
    title_zh: z.string().optional(),
    time_zh: z.string().optional(),
    description_zh: z.string().optional(),
  }),
});

const projects = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    github: z.string().url(),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date(),
  }),
});

const experiences = defineCollection({
  schema: z.object({
    role: z.string(),
    organization: z.string(),
    team: z.string().optional(),
    time: z.string(),
    current: z.boolean().default(false),
    description: z.string().optional(),
    date: z.coerce.date(), // 用于排序
    // —— 中文版本可选覆盖字段（不写则 fallback 到英文版）——
    role_zh: z.string().optional(),
    organization_zh: z.string().optional(),
    team_zh: z.string().optional(),
    time_zh: z.string().optional(),
    description_zh: z.string().optional(),
  }),
});

export const collections = { papers, experiences, games, volunteers, projects };