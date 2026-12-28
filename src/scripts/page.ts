const root = document.documentElement

if (/Mac|iPhone|iPad/.test(navigator.userAgent)) {
  for (const key of document.querySelectorAll("[data-mod]")) key.textContent = "⌘"
}

document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
  const dark = root.classList.toggle("dark")
  try {
    localStorage.setItem("theme", dark ? "dark" : "light")
  } catch {}
})

const header = document.querySelector<HTMLElement>("[data-header]")
const paint = () => {
  const moved = scrollY > 8
  header?.classList.toggle("border-line!", moved)
  header?.classList.toggle("bg-ground/90", moved)
  header?.classList.toggle("backdrop-blur-md", moved)
}
addEventListener("scroll", paint, { passive: true })
paint()

for (const list of document.querySelectorAll<HTMLElement>('[role="tablist"]')) {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')]
  const select = (tab: HTMLButtonElement) => {
    for (const other of tabs) {
      const active = other === tab
      other.setAttribute("aria-selected", String(active))
      other.tabIndex = active ? 0 : -1
      const panel = document.getElementById(other.getAttribute("aria-controls") ?? "")
      if (panel?.hasAttribute("data-stack")) panel.toggleAttribute("data-off", !active)
      else if (panel) panel.hidden = !active
    }
    list.dispatchEvent(new CustomEvent("select-tab", { detail: tab.dataset.tab }))
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab))
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
      if (!step) return
      const next = tabs[(i + step + tabs.length) % tabs.length]
      select(next)
      next.focus()
    })
  })
}

document.addEventListener("click", async (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>("[data-copy]")
  if (!button) return
  const text = button.closest("[data-copy-scope]")?.querySelector("[data-copy-text]")?.textContent ?? ""
  try {
    await navigator.clipboard.writeText(text)
    button.dataset.copied = ""
    setTimeout(() => delete button.dataset.copied, 1500)
  } catch {}
})
export {}
