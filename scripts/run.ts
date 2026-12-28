import { spawn } from "node:child_process"
import { Worker } from "node:worker_threads"
import { compile } from "../src/lib/compile.ts"

export interface Outcome {
  outputs: string[]
  error?: string
  ms: number
}

const source = `
const { parentPort, workerData } = require("node:worker_threads")
const solve = new Function(workerData.code + "\\nreturn solve")()
for (const input of workerData.inputs) parentPort.postMessage(String(solve(input)))
`

export function runTs(code: string, inputs: string[], limit: number): Promise<Outcome> {
  return new Promise((resolve) => {
    const outputs: string[] = []
    const started = performance.now()
    const worker = new Worker(source, { eval: true, workerData: { code: compile(code), inputs } })
    const finish = (error?: string) => {
      clearTimeout(timer)
      void worker.terminate()
      resolve({ outputs, error, ms: performance.now() - started })
    }
    const timer = setTimeout(() => finish("time limit"), limit)
    worker.on("message", (output: string) => {
      outputs.push(output)
      if (outputs.length === inputs.length) finish()
    })
    worker.on("error", (error) => finish(String(error)))
  })
}

function seeded(seed: number) {
  let state = seed
  return (low: number, high: number) => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return low + Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * (high - low + 1))
  }
}

const load = (code: string, name: string) => new Function(`${compile(code)}\nreturn ${name}`)()

export function makeInputs(code: string, kind: "small" | "large", count: number, seed: number): string[] {
  const make = load(code, kind)
  const random = seeded(seed)
  return Array.from({ length: count }, () => `${make(random)}\n`)
}

export function makeEdges(code: string, seed: number): string[] {
  return load(code, "edges")(seeded(seed)).map((input: string) => `${input}\n`)
}

export function runProgram(command: string, args: string[], input: string, limit: number): Promise<Outcome> {
  return new Promise((resolve) => {
    const started = performance.now()
    const child = spawn(command, args, { timeout: limit })
    let output = ""
    let errors = ""
    child.stdout.setEncoding("utf8").on("data", (part: string) => (output += part))
    child.stderr.setEncoding("utf8").on("data", (part: string) => (errors += part))
    child.stdin.on("error", () => {})
    child.stdin.end(input)
    child.on("error", (error) => resolve({ outputs: [""], error: String(error), ms: 0 }))
    child.on("close", (code, signal) => {
      const error = signal ? "time limit" : code === 0 ? undefined : errors.trim() || `exit code ${code}`
      resolve({ outputs: [output], error, ms: performance.now() - started })
    })
  })
}

export const same = (a: string, b: string) => a.trimEnd() === b.trimEnd()
