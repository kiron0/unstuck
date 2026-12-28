interface Entry {
  title: string
  about: string
  kind: string
  path: string
}

const dialog = document.querySelector<HTMLDialogElement>("[data-search]")!
const field = dialog.querySelector("input")!
const list = dialog.querySelector("ul")!
const empty = dialog.querySelector<HTMLElement>("[data-search-empty]")!
const base = document.documentElement.dataset.base!

let entries: Entry[] | undefined
let active = 0

const score = (entry: Entry, words: string[]) => {
  const title = entry.title.toLowerCase()
  const all = `${title} ${entry.about} ${entry.kind}`.toLowerCase()
  if (!words.every((word) => all.includes(word))) return -1
  return words.reduce((sum, word) => sum + (title.startsWith(word) ? 3 : title.includes(word) ? 2 : 1), 0)
}

const mark = () => {
  const links = [...list.querySelectorAll("a")]
  links.forEach((link, i) => link.toggleAttribute("data-active", i === active))
  links[active]?.scrollIntoView({ block: "nearest" })
}

const draw = () => {
  const words = field.value.toLowerCase().split(/\s+/).filter(Boolean)
  const found = (entries ?? [])
    .map((entry) => ({ entry, rank: score(entry, words) }))
    .filter(({ rank }) => rank >= 0)
    .sort((a, b) => b.rank - a.rank)
    .slice(0, 8)
  list.replaceChildren(
    ...found.map(({ entry }) => {
      const link = document.createElement("a")
      link.href = base + entry.path
      link.className = "flex items-baseline justify-between gap-4 rounded-lg px-3 py-2.5 data-active:bg-brand-wash"
      const title = document.createElement("span")
      title.className = "font-medium"
      title.textContent = entry.title
      const kind = document.createElement("span")
      kind.className = "shrink-0 text-sm text-soft"
      kind.textContent = entry.kind
      link.append(title, kind)
      const item = document.createElement("li")
      item.append(link)
      return item
    }),
  )
  empty.hidden = found.length > 0 || !entries
  active = 0
  mark()
}

const openSearch = async () => {
  if (dialog.open) return
  dialog.showModal()
  field.select()
  try {
    entries ??= (await (await fetch(`${base}search.json`)).json()) as Entry[]
  } catch {
    empty.textContent = "The search list did not load. Reload the page and try again."
    empty.hidden = false
    return
  }
  draw()
}

document.querySelector("[data-search-open]")?.addEventListener("click", () => void openSearch())
field.addEventListener("input", draw)
addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
    event.preventDefault()
    void openSearch()
  }
})
dialog.addEventListener("keydown", (event) => {
  const links = list.querySelectorAll("a")
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault()
    active = (active + (event.key === "ArrowDown" ? 1 : -1) + links.length) % Math.max(links.length, 1)
    mark()
  } else if (event.key === "Enter" && links[active]) {
    event.preventDefault()
    links[active].click()
  }
})
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close()
})

export {}
