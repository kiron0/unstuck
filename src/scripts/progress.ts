export type Mode = "solved" | "fixed"

type Progress = Record<string, Partial<Record<Mode, true>>>

const key = "unstuck:progress"

export function readProgress(): Progress {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "{}")
  } catch {
    return {}
  }
}

export function saveProgress(slug: string, mode: Mode) {
  const progress = readProgress()
  progress[slug] = { ...progress[slug], [mode]: true }
  try {
    localStorage.setItem(key, JSON.stringify(progress))
  } catch {}
}

export function markRows() {
  const progress = readProgress()
  for (const row of document.querySelectorAll<HTMLElement>("[data-problem]")) {
    row.toggleAttribute("data-solved", Boolean(progress[row.dataset.problem!]?.solved))
    row.toggleAttribute("data-fixed", Boolean(progress[row.dataset.problem!]?.fixed))
  }
}
