import { z } from "astro/zod"
import { topicBySlug } from "../data/topics.ts"

const topic = z.string().refine((slug) => topicBySlug.has(slug), "Unknown topic. Add it to src/data/topics.ts first.")

export const levels = ["easy", "medium", "hard"] as const

export const stages = [
  { key: "limits", name: "Read the limits", asks: "How much time do you have?" },
  { key: "slow", name: "Try the slow way", asks: "Where does it waste work?" },
  { key: "pattern", name: "Spot the pattern", asks: "What have you seen before?" },
  { key: "build", name: "Build on it", asks: "How do the pieces fit?" },
  { key: "corners", name: "Check the corners", asks: "What could still break?" },
] as const

export const problemSchema = z
  .object({
    title: z.string().min(3).max(40),
    level: z.enum(levels),
    topic,
    added: z.coerce.date(),
    summary: z.string().min(20).max(120),
    time: z.number().positive(),
    memory: z.number().positive(),
    samples: z.number().int().min(1).max(3),
    notes: z.array(z.string()),
    hints: z.array(z.string()).length(3),
    quiz: z.object({ options: z.array(topic).length(3), tell: z.string() }),
    thinking: z.object({
      limits: z.string(),
      slow: z.string(),
      pattern: z.string(),
      build: z.string(),
      corners: z.string(),
    }),
    complexity: z.object({ time: z.string(), space: z.string(), why: z.string() }),
    method: z
      .object({
        name: z.string().min(3).max(50),
        spot: z.array(z.string()).min(2).max(4),
        steps: z.array(z.string()).min(3).max(5),
        why: z.string().min(80),
      })
      .optional(),
    ways: z.array(z.object({ name: z.string(), time: z.string(), note: z.string() })).min(2).max(4).optional(),
    tips: z.array(z.string()).min(3).max(5).optional(),
    twists: z.array(z.object({ change: z.string(), then: z.string() })).min(2).max(4).optional(),
    practice: z.object({ name: z.string(), url: z.url(), rating: z.number().int().optional() }).optional(),
    bug: z.object({
      hints: z.array(z.string()).min(1),
      broken: z.string(),
      fixed: z.string(),
      why: z.string(),
    }),
  })
  .refine((data) => data.notes.length === data.samples, "Write one note for each sample.")
  .refine((data) => !data.quiz.options.includes(data.topic), "The quiz options must not contain the right answer.")

export type ProblemData = z.infer<typeof problemSchema>
