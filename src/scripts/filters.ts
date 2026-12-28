import { mount } from "@/scripts/mount.ts"
import "@/scripts/progress.ts"

const saved = "unstuck:hide-topics"

mount("[data-filters]", (root, signal) => {
  const form = root as HTMLFormElement
  const text = form.elements.namedItem("text") as HTMLInputElement
  const topic = form.elements.namedItem("topic") as HTMLSelectElement
  const hide = form.elements.namedItem("hide") as HTMLInputElement
  const choices = [...form.querySelectorAll<HTMLButtonElement>("[data-level-choice]")]
  const rows = [...document.querySelectorAll<HTMLElement>("[data-problem]")]
  const none = document.querySelector<HTMLElement>("[data-none]")!
  const count = document.querySelector<HTMLElement>("[data-count]")!
  let level = "all"

  const apply = () => {
    const words = text.value.toLowerCase().split(/\s+/).filter(Boolean)
    let shown = 0
    for (const row of rows) {
      const fits =
        (level === "all" || row.dataset.level === level) &&
        (!topic.value || row.dataset.topic === topic.value) &&
        words.every((word) => row.dataset.text!.includes(word))
      row.hidden = !fits
      if (fits) shown++
      row.querySelector<HTMLElement>("[data-topic-name]")!.style.visibility = hide.checked ? "hidden" : ""
    }
    choices.forEach((choice) => choice.setAttribute("aria-pressed", String(choice.dataset.levelChoice === level)))
    none.hidden = shown > 0
    count.textContent = `${shown} ${shown === 1 ? "problem" : "problems"}`
  }

  const remember = () => {
    const url = new URL(location.href)
    const values = { text: text.value.trim(), level: level === "all" ? "" : level, topic: topic.value }
    for (const [name, value] of Object.entries(values)) {
      if (value) url.searchParams.set(name, value)
      else url.searchParams.delete(name)
    }
    if (url.href !== location.href) history.replaceState(history.state, "", url)
  }

  const change = () => {
    for (const row of rows) row.classList.remove("reveal-wait")
    apply()
    remember()
  }

  const pick = (value: string) => {
    topic.value = value
    if (topic.selectedIndex < 0) topic.selectedIndex = 0
    topic.dispatchEvent(new Event("change"))
  }

  const query = new URLSearchParams(location.search)
  text.value = query.get("text") ?? ""
  if (choices.some((choice) => choice.dataset.levelChoice === query.get("level"))) level = query.get("level")!
  pick(query.get("topic") ?? "")
  try {
    hide.checked = localStorage.getItem(saved) === "yes"
  } catch {}

  hide.addEventListener("change", () => {
    try {
      localStorage.setItem(saved, hide.checked ? "yes" : "no")
    } catch {}
  })
  for (const choice of choices) {
    choice.addEventListener("click", () => {
      level = choice.dataset.levelChoice!
      change()
    })
  }
  document.querySelector("[data-clear-filters]")!.addEventListener("click", () => {
    text.value = ""
    level = "all"
    pick("")
    change()
    text.focus()
  }, { signal })
  form.addEventListener("input", change)
  form.addEventListener("submit", (event) => event.preventDefault())
  apply()
})
