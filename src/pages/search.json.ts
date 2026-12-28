import type { APIRoute } from "astro"
import { topics } from "@/data/topics.ts"
import { getProblems, topicOf } from "@/lib/problems.ts"

export const GET: APIRoute = async () => {
  const problems = await getProblems()
  return Response.json([
    ...problems.map((problem) => ({
      title: problem.data.title,
      about: `${problem.data.summary} ${problem.data.level}`,
      kind: topicOf(problem).name,
      path: `problems/${problem.id}/`,
    })),
    ...topics.map((topic) => ({ title: topic.name, about: topic.about, kind: "Topic", path: `topics/${topic.slug}/` })),
  ])
}
