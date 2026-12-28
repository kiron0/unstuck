import { getCollection, type CollectionEntry } from "astro:content"
import { topicBySlug } from "@/data/topics.ts"

export type Problem = CollectionEntry<"problems">

const files = import.meta.glob<string>("../../problems/*/{*.ts,*.cpp,*.py,input/*.txt,output/*.txt}", {
  query: "?raw",
  import: "default",
  eager: true,
})

const file = (slug: string, name: string) => files[`../../problems/${slug}/${name}`]

export async function getProblems() {
  const problems = await getCollection("problems")
  return problems.sort((a, b) => b.data.added.getTime() - a.data.added.getTime() || a.data.title.localeCompare(b.data.title))
}

export function getTests({ id }: Problem) {
  const tests: { input: string; output: string }[] = []
  for (let i = 1; file(id, `input/${i}.txt`) !== undefined; i++) {
    tests.push({ input: file(id, `input/${i}.txt`), output: file(id, `output/${i}.txt`) })
  }
  return tests
}

const starter = `function solve(input: string) {
  const [n, ...data] = input.trim().split(/\\s+/).map(Number)

  return 0
}
`

export function getCode({ id, data }: Problem) {
  const ts = file(id, "solution.ts")
  return {
    cpp: file(id, "solution.cpp"),
    py: file(id, "solution.py"),
    ts,
    gen: file(id, "gen.ts").split("\nfunction edges(")[0],
    starter: file(id, "starter.ts") ?? starter,
    broken: ts.replace(data.bug.fixed, () => data.bug.broken),
  }
}

export const topicOf = ({ data }: Problem) => topicBySlug.get(data.topic)!

export const limitsOf = ({ body = "" }: Problem) =>
  body
    .split("## Limits")[1]
    .split("\n")
    .filter((line) => line.startsWith("- "))
    .map((line) => line.slice(2))
