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

const source = `
onmessage = ({ data: { code, input } }) => {
  let solve
  try {
    solve = new Function(code + "\\nreturn typeof solve === 'function' ? solve : undefined")()
    if (!solve) throw new Error("Keep the name solve, so that the tests can call your function.")
  } catch (error) {
    postMessage({ error: String(error) })
    return
  }
  const started = performance.now()
  try {
    const answer = solve(input)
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

let url: string | undefined

export function run(code: string, input: string, limit: number): Promise<{ output?: string; error?: string; ms: number }> {
  url ??= URL.createObjectURL(new Blob([source], { type: "text/javascript" }))
  return new Promise((resolve) => {
    const worker = new Worker(url!)
    const finish = (result: { output?: string; error?: string; ms?: number }) => {
      clearTimeout(timer)
      worker.terminate()
      resolve({ ms: 0, ...result })
    }
    let timer = setTimeout(() => finish({ error: "The browser took too long to start the code. Try again." }), 20000)
    worker.onmessage = ({ data }) => {
      if (!data.ready) return finish(data)
      clearTimeout(timer)
      timer = setTimeout(() => finish({ error: "time", ms: limit }), limit)
      worker.postMessage({ code, input })
    }
    worker.onerror = (event) => finish({ error: event.message || "The code could not start." })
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
