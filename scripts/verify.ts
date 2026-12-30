import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"
import { availableParallelism, tmpdir } from "node:os"
import { join } from "node:path"
import { parseArgs } from "node:util"
import { parse } from "yaml"
import { problemSchema } from "../src/lib/schema.ts"
import { makeEdges, makeInputs, runTs, runProgram, same } from "./run.ts"

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { write: { type: "boolean", default: false }, seed: { type: "string", default: "7" } },
})

const root = join(import.meta.dirname, "..", "problems")
const build = mkdtempSync(join(tmpdir(), "unstuck-"))
const slugs = positionals.length
  ? positionals
  : readdirSync(root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort()

const SMALL_CASES = 1000
const PROGRAM_CASES = 50
const PYTHON_FACTOR = 5
const EDGE_BRUTE_LIMIT = 1500
const MAX_TEST_BYTES = 64 * 1024

class Failure extends Error {}

function check(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Failure(message)
}

const short = (text: string) => (text.length > 300 ? `${text.slice(0, 300)}…` : text.trimEnd())

function expectSame(who: string, input: string, got: string, want: string) {
  check(same(got, want), `${who} gave a wrong answer.\ninput:\n${short(input)}\nexpected:\n${short(want)}\ngot:\n${short(got)}`)
}

async function verify(slug: string) {
  const folder = join(root, slug)
  const read = (name: string) => readFileSync(join(folder, name), "utf8")
  check(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug), "Use lowercase words with dashes for the folder name.")

  const [, front, body] = read("problem.md").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? []
  check(front, "problem.md has no front matter.")
  const parsed = problemSchema.safeParse(parse(front))
  check(parsed.success, `problem.md: ${parsed.error?.issues.map((issue) => `${issue.path.join(".")} ${issue.message}`).join("; ")}`)
  const problem = parsed.data
  for (const heading of ["## Input", "## Output", "## Limits"]) check(body.includes(heading), `problem.md has no "${heading}" part.`)

  for (const part of ["method", "ways", "tips", "twists"] as const) check(problem[part], `problem.md has no ${part}. See "What goes into problem.md" in CONTRIBUTING.md.`)

  const limit = problem.time * 1000
  const solution = read("solution.ts")
  const brute = read("brute.ts")
  const gen = read("gen.ts")
  check(solution.split(problem.bug.fixed).length === 2, "bug.fixed must appear exactly once in solution.ts.")
  const buggy = solution.replace(problem.bug.fixed, () => problem.bug.broken)

  const small = makeInputs(gen, "small", SMALL_CASES, Number(values.seed))
  const [slow, fast] = await Promise.all([runTs(brute, small, 30000), runTs(solution, small, 30000)])
  check(!slow.error, `brute.ts: ${slow.error}`)
  check(!fast.error, `solution.ts: ${fast.error}`)
  small.forEach((input, i) => expectSame("solution.ts", input, fast.outputs[i], slow.outputs[i]))

  const count = readdirSync(join(folder, "input")).length
  check(count > problem.samples, "Add at least one hidden test after the samples.")
  const inputs = Array.from({ length: count }, (_, i) => read(`input/${i + 1}.txt`))
  if (values.write) {
    for (const [i, input] of inputs.entries()) {
      const { outputs, error } = await runTs(solution, [input], limit)
      check(!error, `solution.ts on test ${i + 1}: ${error}`)
      writeFileSync(join(folder, "output", `${i + 1}.txt`), `${outputs[0]}\n`)
    }
  }
  check(readdirSync(join(folder, "output")).length === count, "Every input needs an output with the same name.")
  const wanted = inputs.map((_, i) => read(`output/${i + 1}.txt`))
  for (const [i, input] of inputs.entries()) {
    check(statSync(join(folder, "input", `${i + 1}.txt`)).size <= MAX_TEST_BYTES, `Test ${i + 1} is over 64 KB. Put big inputs in gen.ts.`)
    const { outputs, error } = await runTs(brute, [input], 1000)
    if (!error) expectSame(`brute.ts on test ${i + 1}`, input, outputs[0], wanted[i])
  }

  check(gen.includes("function edges("), "gen.ts has no edges(). Return the smallest and largest inputs, ties and worst cases there.")
  const timed: { input: string; want: string; ms: number }[] = []
  for (const [i, input] of makeEdges(gen, 5).entries()) {
    const { outputs, error, ms } = await runTs(solution, [input], limit)
    check(!error, `solution.ts on edge ${i + 1}: ${error}\ninput:\n${short(input)}`)
    timed.push({ input, want: outputs[0], ms })
  }
  const edges = await Promise.all(
    timed.map(async (edge, i) => {
      const plain = await runTs(brute, [edge.input], EDGE_BRUTE_LIMIT)
      if (!plain.error) expectSame(`solution.ts on edge ${i + 1}`, edge.input, edge.want, plain.outputs[0])
      return { ...edge, compared: !plain.error }
    }),
  )

  const binary = join(build, slug)
  const compiled = await runProgram("g++", ["-O2", "-std=c++17", "-Wall", "-Wextra", "-Werror", "-o", binary, join(folder, "solution.cpp")], "", 60000)
  check(!compiled.error, `solution.cpp does not compile cleanly.\n${compiled.error}`)

  const [big] = makeInputs(gen, "large", 1, 11)
  const reference = await runTs(solution, [big], limit)
  check(!reference.error, `solution.ts on the large input: ${reference.error}`)

  const cases = [
    ...inputs.map((input, i) => ({ input, want: wanted[i] })),
    ...small.slice(0, PROGRAM_CASES).map((input, i) => ({ input, want: slow.outputs[i] })),
    ...edges,
    { input: big, want: reference.outputs[0] },
  ]
  const times: Record<string, number> = { ts: Math.max(reference.ms, ...edges.map(({ ms }) => ms)) }
  const programs = [
    { name: "cpp", command: binary, args: [], limit },
    { name: "py", command: "python3", args: [join(folder, "solution.py")], limit: limit * PYTHON_FACTOR },
  ]
  for (const program of programs) {
    for (const { input, want } of cases) {
      const { outputs, error, ms } = await runProgram(program.command, program.args, input, program.limit)
      check(!error, `solution.${program.name}: ${error}\ninput:\n${short(input)}`)
      expectSame(`solution.${program.name}`, input, outputs[0], want)
      times[program.name] = Math.max(times[program.name] ?? 0, ms)
    }
  }
  for (const [i, input] of inputs.entries()) {
    const { outputs, error } = await runTs(solution, [input], limit)
    check(!error, `solution.ts on test ${i + 1}: ${error}`)
    expectSame(`solution.ts on test ${i + 1}`, input, outputs[0], wanted[i])
  }

  const broken: number[] = []
  for (const [i, input] of inputs.entries()) {
    const { outputs, error } = await runTs(buggy, [input], limit)
    if (error || !same(outputs[0], wanted[i])) broken.push(i + 1)
  }
  check(broken.length > 0, "The broken version passes every test. Add a test that catches it.")
  check(broken[0] > problem.samples, "The broken version fails a sample. The samples must pass, so that the bug stays hidden.")

  if (existsSync(join(folder, "starter.ts"))) {
    const { error } = await runTs(read("starter.ts"), [inputs[0]], limit)
    check(!error, `starter.ts: ${error}`)
  }

  return Object.entries(times)
    .map(([name, ms]) => `${name} ${Math.round(ms)} ms`)
    .concat(`${edges.length} edges, ${edges.filter(({ compared }) => compared).length} checked by the slow one`)
    .join(", ")
}

const types = await runProgram(join(root, "..", "node_modules", ".bin", "tsc"), ["-p", root], "", 120000)
if (types.error) {
  console.log(`The TypeScript files have type errors.\n${types.outputs[0]}`)
  process.exit(1)
}

const queue = [...slugs]
let failed = 0

async function work() {
  for (let slug = queue.shift(); slug; slug = queue.shift()) {
    try {
      const times = await verify(slug)
      console.log(`PASS  ${slug.padEnd(22)} slowest: ${times}`)
    } catch (error) {
      if (!(error instanceof Failure)) throw error
      failed++
      console.log(`FAIL  ${slug}\n${error.message.replaceAll(/^/gm, "      ")}`)
    }
  }
}

await Promise.all(Array.from({ length: Math.max(1, Math.floor(availableParallelism() / 2)) }, work))
rmSync(build, { recursive: true })

console.log(`\n${slugs.length - failed} of ${slugs.length} problems passed.`)
if (failed) process.exit(1)
