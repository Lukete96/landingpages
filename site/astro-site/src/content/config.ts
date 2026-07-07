import { defineCollection, z } from 'astro:content';

const produtos = defineCollection({
  type: 'content',
  schema: z.object({
    nome: z.string(),
    categoria: z.enum(['camiseta', 'blusa', 'camisa-time']),
    preco: z.number(),
    imagem: z.string().default(''),
    descricao: z.string(),
  }),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.date(),
    author: z.string(),
    keywords: z.array(z.string()),
    draft: z.boolean().default(true),
  }),
});

export const collections = { produtos, blog };
