import type { APIRoute, GetStaticPaths } from "astro"
import { getCode, getProblems, getTests, type Problem } from "@/lib/problems.ts"

export const getStaticPaths = (async () => {
  const problems = await getProblems()
  return problems.map((problem) => ({ params: { slug: problem.id }, props: { problem } }))
}) satisfies GetStaticPaths

export const GET: APIRoute<{ problem: Problem }> = ({ props: { problem } }) => {
  const { ts, gen, starter, broken } = getCode(problem)
  return Response.json({
    tests: getTests(problem),
    samples: problem.data.samples,
    limit: problem.data.time * 1000,
    solution: ts,
    gen,
    starter,
    broken,
  })
}
