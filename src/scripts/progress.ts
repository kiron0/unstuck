import { mount } from "@/scripts/mount.ts"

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

mount("[data-problem]", (row) => {
  const mine = readProgress()[row.dataset.problem!]
  row.toggleAttribute("data-solved", Boolean(mine?.solved))
  row.toggleAttribute("data-fixed", Boolean(mine?.fixed))
})
