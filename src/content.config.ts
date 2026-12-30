import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    titulo: z.string().max(70),
    descricao: z.string().max(160),
    data: z.coerce.date(),
    atualizado: z.coerce.date().optional(),
    tema: z.string(),
    palavraChave: z.string(),
    funil: z.enum(["topo", "meio", "fundo"]).default("topo"),
    rascunho: z.boolean().default(false),
    perguntas: z
      .array(z.object({ pergunta: z.string(), resposta: z.string() }))
      .default([]),
    fontes: z.array(z.object({ titulo: z.string(), url: z.string().url() })).default([]),
    ref: z.string().default("BLOG"),
    capa: z.string().url().optional(),
    capaAlt: z.string().optional(),
    capaCredito: z.string().optional(),
    capaCreditoUrl: z.string().url().optional(),
  }),
});

export const collections = { blog };
