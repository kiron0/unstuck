export interface Test {
  name: string
  input: string
  output: string
}

export interface Verdict {
  ok: boolean
  label: string
  got?: string
  error?: string
  ms: number
}

const build = (code: string) => `
const load = () => {
${code}
return typeof solve === "function" ? solve : undefined
}
onmessage = ({ data }) => {
  const started = performance.now()
  try {
    const solve = load()
    if (!solve) throw new Error("Keep the name solve, so that the tests can call your function.")
    const answer = solve(data)
    postMessage({ output: answer === undefined ? "" : String(answer), ms: performance.now() - started })
  } catch (error) {
    postMessage({ error: String(error), ms: performance.now() - started })
  }
}
postMessage({ ready: true })
`

export const seeded = `
function seeded(seed) {
  let state = seed
  return (low, high) => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return low + Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * (high - low + 1))
  }
}
`

const syntaxError = (line: number) => `The code has a syntax error near line ${line}.`

export async function run(code: string, input: string, limit: number): Promise<{ output?: string; error?: string; ms: number }> {
  const { compile } = await import("@/lib/compile.ts")
  let script: string
  try {
    script = compile(code)
  } catch (error) {
    const line = (error as { loc?: { line: number } }).loc?.line ?? 1
    return { error: syntaxError(line), ms: 0 }
  }
  const url = URL.createObjectURL(new Blob([build(script)], { type: "text/javascript" }))
  return new Promise((resolve) => {
    const worker = new Worker(url)
    const finish = (result: { output?: string; error?: string; ms?: number }) => {
      clearTimeout(timer)
      worker.terminate()
      URL.revokeObjectURL(url)
      resolve({ ms: 0, ...result })
    }
    let timer = setTimeout(() => finish({ error: "The browser took too long to start the code. Try again." }), 20000)
    worker.onmessage = ({ data }) => {
      if (!data.ready) return finish(data)
      clearTimeout(timer)
      timer = setTimeout(() => finish({ error: "time", ms: limit }), limit)
      worker.postMessage(input)
    }
    worker.onerror = (event) => {
      const line = Math.min(Math.max(1, event.lineno - 2), code.trimEnd().split("\n").length)
      finish({ error: syntaxError(line) })
    }
  })
}

const clean = (text: string) => text.trimEnd().replaceAll("\r\n", "\n")

export async function judge(code: string, test: Test, limit: number): Promise<Verdict> {
  const { output, error, ms } = await run(code, test.input, limit)
  if (error === "time") return { ok: false, label: "Too slow", ms }
  if (error) return { ok: false, label: "Crashed", error, ms }
  const ok = clean(output!) === clean(test.output)
  return { ok, label: ok ? "Passed" : "Wrong answer", got: output, ms }
}
