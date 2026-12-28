import { createEditor } from "@/scripts/editor.ts"
import { mount } from "@/scripts/mount.ts"
import { judge, run, seeded, type Test, type Verdict } from "@/scripts/judge.ts"
import { readProgress, saveProgress, type Mode } from "@/scripts/progress.ts"

interface Data {
  tests: { input: string; output: string }[]
  samples: number
  limit: number
  solution: string
  gen: string
  starter: string
  broken: string
}

const shorten = (text: string) => (text.length > 400 ? `${text.slice(0, 400)}…` : text.trimEnd() || "(nothing)")

const block = (label: string, text: string) => {
  const box = document.createElement("div")
  const name = document.createElement("p")
  name.className = "text-xs text-soft"
  name.textContent = label
  const value = document.createElement("pre")
  value.className = "mt-1 max-h-40 overflow-auto rounded-md bg-sunken px-2.5 py-1.5 text-[0.8125rem] leading-relaxed"
  value.textContent = shorten(text)
  box.append(name, value)
  return box
}

const describe = (test: Test, verdict: Verdict) => {
  const box = document.createElement("div")
  box.className = "grid gap-3 pb-1"
  const head = document.createElement("p")
  head.className = "flex items-baseline justify-between gap-3 text-sm"
  const name = document.createElement("span")
  name.className = "font-medium"
  name.textContent = test.name
  const label = document.createElement("span")
  label.className = `font-mono text-[0.8125rem] ${verdict.ok ? "text-pass" : "text-fail"}`
  label.textContent = wording(verdict)
  head.append(name, label)
  box.append(head, block("Input", test.input))
  if (verdict.error) box.append(block("Error", verdict.error))
  else {
    const pair = document.createElement("div")
    pair.className = "grid grid-cols-2 gap-3"
    pair.append(block("Expected", test.output))
    if (verdict.got !== undefined) pair.append(block("Your answer", verdict.got))
    box.append(pair)
  }
  return box
}

const wording = ({ ok, label, ms }: Verdict) => (ok ? `${label}, ${Math.max(1, Math.round(ms))} ms` : label)

const still = matchMedia("(prefers-reduced-motion: reduce)")
const pause = () => new Promise((resolve) => setTimeout(resolve, still.matches ? 0 : 140))

mount("[data-workspace]", (root, signal) => {
  const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-${name}]`)!
  const slug = root.dataset.workspace!
  const runButton = find<HTMLButtonElement>("run")
  const resetButton = find<HTMLButtonElement>("reset")
  const summary = find("summary")
  const results = find("results")
  const detail = find("verdict")
  const lamps = [...root.querySelectorAll<HTMLButtonElement>("[data-lamp]")]
  const note = find("fixed-note")
  const intro = find("fix-intro")

  let data: Data | undefined
  let mode: Mode = "solved"
  let running = false
  let large: Test | undefined
  let outcomes: { test: Test; verdict: Verdict }[] = []

  const draftKey = () => `unstuck:code:${slug}:${mode}`
  const original = () => (mode === "solved" ? data!.starter : data!.broken)

  const readDraft = () => {
    try {
      return localStorage.getItem(draftKey())
    } catch {
      return null
    }
  }

  const saveDraft = (code: string) => {
    try {
      if (code === original()) localStorage.removeItem(draftKey())
      else localStorage.setItem(draftKey(), code)
    } catch {}
  }

  const editor = createEditor(find("editor"), () => void start(), saveDraft)
  signal.addEventListener("abort", editor.destroy)

  const pick = (at?: number) => {
    lamps.forEach((lamp, i) => lamp.setAttribute("aria-pressed", String(i === at)))
    detail.replaceChildren(...(at === undefined ? [] : [describe(outcomes[at].test, outcomes[at].verdict)]))
    results.hidden = at === undefined && note.hidden
    results.scrollTop = 0
  }

  const darken = () => {
    outcomes = []
    root.dataset.state = "idle"
    for (const lamp of lamps) {
      delete lamp.dataset.lit
      lamp.disabled = true
      lamp.setAttribute("aria-label", `${lamp.dataset.lamp}: not run yet`)
    }
    note.hidden = true
    pick()
  }

  lamps.forEach((lamp, i) =>
    lamp.addEventListener("click", () => pick(lamp.getAttribute("aria-pressed") === "true" ? undefined : i)),
  )

  const getLarge = async () => {
    if (large) return large
    const make = `${data!.gen}\n${seeded}\nfunction solve() { return large(seeded(11)) + "\\n" }`
    const input = (await run(make, "", 10000)).output
    if (!input) return
    const output = (await run(data!.solution, input, 20000)).output
    if (output === undefined) return
    large = { name: "Max test", input, output }
    return large
  }

  const start = async () => {
    if (running || !data) return
    running = true
    runButton.disabled = true
    summary.textContent = "Running"
    darken()
    root.dataset.state = "running"

    const code = editor.read()
    const at = mode
    const tests: Test[] = data.tests.map((test, i) => ({
      ...test,
      name: i < data!.samples ? `Sample ${i + 1}` : `Test ${i + 1}`,
    }))
    let passed = 0
    let failed = ""
    const total = tests.length + 1
    for (let i = 0; i < total && !failed; i++) {
      const test = tests[i] ?? (await getLarge())
      if (!test) break
      const lamp = lamps[i]
      lamp.dataset.lit = "now"
      const [verdict] = await Promise.all([judge(code, test, data.limit), pause()])
      if (signal.aborted) return
      outcomes.push({ test, verdict })
      lamp.dataset.lit = verdict.ok ? "pass" : "fail"
      lamp.disabled = false
      lamp.setAttribute("aria-label", `${lamp.dataset.lamp}: ${wording(verdict)}`)
      if (verdict.ok) passed++
      else {
        failed = test.name
        pick(i)
      }
    }

    const done = !failed && passed >= tests.length
    root.dataset.state = done ? "pass" : "fail"
    summary.textContent = done ? "All tests passed" : `Failed on ${failed}`
    if (done) {
      saveProgress(slug, at)
      showProgress()
      note.hidden = at !== "fixed"
      pick()
    }
    runButton.disabled = false
    running = false
  }

  const showProgress = () => {
    const mine = readProgress()[slug]
    document.querySelector<HTMLElement>("[data-solved-mark]")?.toggleAttribute("hidden", !mine?.solved)
    document.querySelector<HTMLElement>("[data-fixed-mark]")?.toggleAttribute("hidden", !mine?.fixed)
  }

  const show = () => {
    editor.load(readDraft() ?? original())
    intro.hidden = mode !== "fixed"
    darken()
    summary.textContent = ""
  }

  find("modes").addEventListener("select-tab", (event) => {
    mode = (event as CustomEvent<Mode>).detail
    if (data) show()
  })
  runButton.addEventListener("click", () => void start())
  resetButton.addEventListener("click", () => {
    editor.load(original())
    saveDraft(original())
    darken()
    summary.textContent = "Back to the original code"
  })

  showProgress()

  const prepare = async () => {
    try {
      const response = await fetch(root.dataset.source!, { signal })
      if (!response.ok) throw new Error(String(response.status))
      data = (await response.json()) as Data
      editor.load(readDraft() ?? original())
      runButton.disabled = false
      resetButton.disabled = false
    } catch {
      if (!signal.aborted) summary.textContent = "The tests did not load. Reload the page to try again."
    }
  }
  void prepare()
})
