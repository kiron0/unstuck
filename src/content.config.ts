import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { problemSchema } from "./lib/schema.ts"

export const collections = {
  problems: defineCollection({
    loader: glob({
      pattern: "*/problem.md",
      base: "./problems",
      generateId: ({ entry }) => entry.split("/")[0],
    }),
    schema: problemSchema,
  }),
}
