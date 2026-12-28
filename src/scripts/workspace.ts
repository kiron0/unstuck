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

const row = (test: Test, verdict: Verdict, open: boolean) => {
  const item = document.createElement("li")
  item.className = "border-b last:border-b-0"
  const box = document.createElement("details")
  box.open = open
  const head = document.createElement("summary")
  head.className = "flex items-center justify-between gap-3 px-4 py-2"
  const name = document.createElement("span")
  name.textContent = test.name
  const label = document.createElement("span")
  label.className = `font-mono text-[0.8125rem] ${verdict.ok ? "text-pass" : "text-fail"}`
  label.textContent = verdict.ok ? `${verdict.label}, ${Math.max(1, Math.round(verdict.ms))} ms` : verdict.label
  head.append(name, label)
  const body = document.createElement("div")
  body.className = "grid gap-3 px-4 pt-1 pb-3"
  body.append(block("Input", test.input))
  if (verdict.error) body.append(block("Error", verdict.error))
  else {
    const pair = document.createElement("div")
    pair.className = "grid grid-cols-2 gap-3"
    pair.append(block("Expected", test.output))
    if (verdict.got !== undefined) pair.append(block("Your answer", verdict.got))
    body.append(pair)
  }
  box.append(head, body)
  item.append(box)
  return item
}

mount("[data-workspace]", (root, signal) => {
  const find = <T extends HTMLElement>(name: string) => root.querySelector<T>(`[data-${name}]`)!
  const slug = root.dataset.workspace!
  const runButton = find<HTMLButtonElement>("run")
  const resetButton = find<HTMLButtonElement>("reset")
  const summary = find("summary")
  const results = find("results")
  const verdicts = find("verdicts")
  const note = find("fixed-note")
  const intro = find("fix-intro")

  let data: Data | undefined
  let mode: Mode = "solved"
  let running = false
  let large: Test | undefined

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

  const getLarge = async () => {
    if (large) return large
    const make = `${data!.gen}\n${seeded}\nfunction solve() { return large(seeded(11)) + "\\n" }`
    const input = (await run(make, "", 10000)).output
    if (!input) return
    const output = (await run(data!.solution, input, 20000)).output
    if (output === undefined) return
    large = { name: "Largest input", input, output }
    return large
  }

  const start = async () => {
    if (running || !data) return
    running = true
    runButton.disabled = true
    summary.textContent = "Running"
    verdicts.replaceChildren()
    results.hidden = false
    note.hidden = true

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
      const verdict = await judge(code, test, data.limit)
      if (signal.aborted) return
      if (!verdict.ok) failed = test.name
      if (verdict.ok) passed++
      verdicts.append(row(test, verdict, !verdict.ok))
    }

    const done = !failed && passed >= tests.length
    summary.textContent = done ? "All tests passed" : `Failed on ${failed}`
    if (done) {
      saveProgress(slug, at)
      showProgress()
      note.hidden = at !== "fixed"
    }
    results.scrollTop = results.scrollHeight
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
    results.hidden = true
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
    results.hidden = true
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
