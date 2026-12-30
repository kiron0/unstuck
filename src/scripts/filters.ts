import { mount } from "@/scripts/mount.ts"
import "@/scripts/progress.ts"

const saved = { topics: "unstuck:hide-topics", layout: "unstuck:layout" }
const size = 24
const still = matchMedia("(prefers-reduced-motion: reduce)")

const store = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {}
}

const slots = (page: number, pages: number) => {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1)
  if (page <= 4) return [1, 2, 3, 4, 5, 0, pages]
  if (page >= pages - 3) return [1, 0, pages - 4, pages - 3, pages - 2, pages - 1, pages]
  return [1, 0, page - 1, page, page + 1, 0, pages]
}

mount("[data-filters]", (root, signal) => {
  const form = root as HTMLFormElement
  const text = form.elements.namedItem("text") as HTMLInputElement
  const topic = form.elements.namedItem("topic") as HTMLSelectElement
  const hide = form.elements.namedItem("hide") as HTMLInputElement
  const choices = [...form.querySelectorAll<HTMLButtonElement>("[data-level-choice]")]
  const layouts = [...form.querySelectorAll<HTMLButtonElement>("[data-layout-choice]")]
  const list = document.querySelector<HTMLElement>("[data-list]")!
  const rows = [...list.querySelectorAll<HTMLElement>("[data-problem]")]
  const none = document.querySelector<HTMLElement>("[data-none]")!
  const count = form.querySelector<HTMLElement>("[data-count]")!
  const place = form.querySelector<HTMLElement>("[data-place]")!
  const pager = document.querySelector<HTMLElement>("[data-pager]")!
  const numbers = pager.querySelector<HTMLElement>("[data-pages]")!
  const short = pager.querySelector<HTMLElement>("[data-page-short]")!
  const steps = [...pager.querySelectorAll<HTMLAnchorElement>("[data-step]")]
  let level = "all"
  let page = 1
  let pages = 1

  const addressOf = (target: number) => {
    const url = new URL(location.href)
    const values = { text: text.value.trim(), level: level === "all" ? "" : level, topic: topic.value, page: target > 1 ? String(target) : "" }
    for (const [name, value] of Object.entries(values)) {
      if (value) url.searchParams.set(name, value)
      else url.searchParams.delete(name)
    }
    return url.href
  }

  const drawPager = () => {
    pager.hidden = pages < 2
    short.textContent = `Page ${page} of ${pages}`
    numbers.replaceChildren(
      ...slots(page, pages).map((target) => {
        const item = document.createElement("li")
        if (!target) {
          item.className = "grid size-10 place-items-center text-soft"
          item.textContent = "…"
          item.ariaHidden = "true"
          return item
        }
        const link = document.createElement("a")
        link.href = addressOf(target)
        link.dataset.page = String(target)
        link.className = "page"
        link.textContent = String(target)
        link.setAttribute("aria-label", `Page ${target}`)
        if (target === page) link.setAttribute("aria-current", "page")
        item.append(link)
        return item
      }),
    )
    for (const step of steps) {
      const target = page + Number(step.dataset.step)
      const works = target >= 1 && target <= pages
      step.dataset.page = String(target)
      step.ariaDisabled = works ? null : "true"
      if (works) step.href = addressOf(target)
      else step.removeAttribute("href")
    }
  }

  const apply = () => {
    const words = text.value.toLowerCase().split(/\s+/).filter(Boolean)
    const found = rows.filter(
      (row) =>
        (level === "all" || row.dataset.level === level) &&
        (!topic.value || row.dataset.topic === topic.value) &&
        words.every((word) => row.dataset.text!.includes(word)),
    )
    pages = Math.max(1, Math.ceil(found.length / size))
    page = Math.min(page, pages)
    const shown = new Set(found.slice((page - 1) * size, page * size))
    for (const row of rows) row.hidden = !shown.has(row)
    delete list.dataset.first
    list.toggleAttribute("data-hide-topics", hide.checked)
    list.hidden = found.length === 0
    none.hidden = found.length > 0
    choices.forEach((choice) => choice.setAttribute("aria-pressed", String(choice.dataset.levelChoice === level)))
    count.textContent = `${found.length} ${found.length === 1 ? "problem" : "problems"}`
    place.textContent = pages > 1 ? `, page ${page} of ${pages}` : ""
    drawPager()
  }

  const settle = () => {
    for (const row of rows) row.classList.remove("reveal-wait", "reveal-in")
  }

  const arrive = () => {
    if (still.matches) return
    list.animate({ opacity: [0, 1], translate: ["0 0.75rem", "0 0"] }, { duration: 360, easing: "cubic-bezier(0.22, 1, 0.36, 1)" })
  }

  const change = () => {
    settle()
    page = 1
    apply()
    const url = addressOf(page)
    if (url !== location.href) history.replaceState(history.state, "", url)
  }

  const turn = (target: number) => {
    const url = addressOf(target)
    settle()
    page = target
    apply()
    history.pushState({ ...history.state, index: (history.state?.index ?? 0) + 1, scrollX: 0, scrollY: 0 }, "", url)
    form.scrollIntoView({ behavior: "instant" })
    list.focus({ preventScroll: true })
    arrive()
  }

  const pick = (value: string) => {
    topic.value = value
    if (topic.selectedIndex < 0) topic.selectedIndex = 0
    topic.dispatchEvent(new Event("change"))
  }

  const markLayout = () => {
    const layout = document.documentElement.dataset.layout ?? "list"
    layouts.forEach((choice) => choice.setAttribute("aria-pressed", String(choice.dataset.layoutChoice === layout)))
  }

  const query = new URLSearchParams(location.search)
  text.value = query.get("text") ?? ""
  if (choices.some((choice) => choice.dataset.levelChoice === query.get("level"))) level = query.get("level")!
  page = Math.max(1, Math.floor(Number(query.get("page"))) || 1)
  pick(query.get("topic") ?? "")
  try {
    hide.checked = localStorage.getItem(saved.topics) === "yes"
  } catch {}
  markLayout()

  hide.addEventListener("change", () => {
    store(saved.topics, hide.checked ? "yes" : "no")
    apply()
  })
  for (const choice of choices) {
    choice.addEventListener("click", () => {
      level = choice.dataset.levelChoice!
      change()
    })
  }
  for (const choice of layouts) {
    choice.addEventListener("click", () => {
      if (choice.getAttribute("aria-pressed") === "true") return
      const layout = choice.dataset.layoutChoice!
      settle()
      document.documentElement.dataset.layout = layout
      store(saved.layout, layout)
      markLayout()
      arrive()
    })
  }
  pager.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[href][data-page]")
    if (!link || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    turn(Number(link.dataset.page))
  })
  document.querySelector("[data-clear-filters]")!.addEventListener("click", () => {
    text.value = ""
    level = "all"
    pick("")
    change()
    text.focus()
  }, { signal })
  form.addEventListener("input", (event) => {
    if (event.target !== hide) change()
  })
  form.addEventListener("submit", (event) => event.preventDefault())
  apply()
})
