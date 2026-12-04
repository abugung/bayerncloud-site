import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const apiExamplesCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/api-examples" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    endpoint: z.string(),
    method: z.enum(["GET", "POST", "PUT", "DELETE"]).default("GET"),
    order: z.number().optional(),
  }),
});

const anleitungenCollection = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/anleitungen" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().optional(),
  }),
});

const marketingKampagnenCollection = defineCollection({
  loader: glob({
    pattern: "**/*.{md,mdx}",
    base: "./src/content/teilnahme-dzt-kampagnen",
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    image: z.string().optional(),
    order: z.number().optional(),
  }),
});

export const collections = {
  "api-examples": apiExamplesCollection,
  anleitungen: anleitungenCollection,
  "teilnahme-dzt-kampagnen": marketingKampagnenCollection,
};
