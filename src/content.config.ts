import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const projectCardCollection = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "**/*md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      id: z.string(),
      projectType: z.string(),
      context: z.string(),
      status: z.string(),
      tech: z.string(),
      images: z.array(
        z.object({
          img: image(),
          caption: z.string(),
        }),
      ),
    }),
});

export const collections = {
  projectCards: projectCardCollection,
};
