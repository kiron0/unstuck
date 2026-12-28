import { navigate } from "astro:transitions/client"
import { mount } from "@/scripts/mount.ts"

interface Entry {
  title: string
  about: string
  kind: string
  path: string
}

let entries: Entry[] | undefined

const score = (entry: Entry, words: string[]) => {
  const title = entry.title.toLowerCase()
  const all = `${title} ${entry.about} ${entry.kind}`.toLowerCase()
  if (!words.every((word) => all.includes(word))) return -1
  return words.reduce((sum, word) => sum + (title.startsWith(word) ? 3 : title.includes(word) ? 2 : 1), 0)
}

mount("[data-search]", (root, signal) => {
  const dialog = root as HTMLDialogElement
  const field = dialog.querySelector("input")!
  const list = dialog.querySelector("ul")!
  const empty = dialog.querySelector<HTMLElement>("[data-search-empty]")!
  const base = document.documentElement.dataset.base!
  let active = 0

  const mark = () => {
    const links = [...list.querySelectorAll("a")]
    links.forEach((link, i) => link.setAttribute("aria-selected", String(i === active)))
    links[active]?.scrollIntoView({ block: "nearest" })
    if (links[active]) field.setAttribute("aria-activedescendant", links[active].id)
    else field.removeAttribute("aria-activedescendant")
  }

  const draw = () => {
    if (!entries) return
    const words = field.value.toLowerCase().split(/\s+/).filter(Boolean)
    const found = entries
      .map((entry) => ({ entry, rank: score(entry, words) }))
      .filter(({ rank }) => rank >= 0)
      .sort((a, b) => b.rank - a.rank)
      .slice(0, words.length ? 12 : 8)
    list.replaceChildren(
      ...found.map(({ entry }, i) => {
        const link = document.createElement("a")
        link.href = base + entry.path
        link.id = `search-result-${i}`
        link.tabIndex = -1
        link.setAttribute("role", "option")
        link.className = "flex min-h-11 items-center justify-between gap-4 rounded-lg px-3 py-2 aria-selected:bg-brand-wash"
        const title = document.createElement("span")
        title.className = "font-medium"
        title.textContent = entry.title
        const kind = document.createElement("span")
        kind.className = "shrink-0 text-sm text-soft"
        kind.textContent = entry.kind
        link.append(title, kind)
        const item = document.createElement("li")
        item.setAttribute("role", "presentation")
        item.append(link)
        return item
      }),
    )
    empty.textContent = "Nothing matches. Try a topic such as graphs, or a word from the story."
    empty.hidden = found.length > 0
    active = 0
    mark()
  }

  const open = async () => {
    if (dialog.open) return
    dialog.showModal()
    field.focus()
    field.select()
    try {
      if (!entries) {
        const response = await fetch(`${base}search.json`)
        if (!response.ok) throw new Error(String(response.status))
        entries = (await response.json()) as Entry[]
      }
    } catch {
      empty.textContent = "The search list did not load. Close this and try again."
      empty.hidden = false
      return
    }
    draw()
  }

  document.querySelector("[data-search-open]")?.addEventListener("click", () => void open(), { signal })
  field.addEventListener("input", draw)
  document.addEventListener(
    "keydown",
    (event) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      void open()
    },
    { signal },
  )
  field.addEventListener("keydown", (event) => {
    const links = list.querySelectorAll("a")
    if (event.isComposing || !links.length) return
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault()
      active = (active + (event.key === "ArrowDown" ? 1 : -1) + links.length) % links.length
      mark()
    } else if (event.key === "Enter") {
      event.preventDefault()
      dialog.close()
      void navigate(links[active].href)
    }
  })
  list.addEventListener("click", (event) => {
    if ((event.target as Element).closest("a") && !event.metaKey && !event.ctrlKey) dialog.close()
  })
})
