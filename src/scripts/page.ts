import { grow } from "@/scripts/grow.ts"
import { mount } from "@/scripts/mount.ts"

const mac = /Mac|iPhone|iPad/.test(navigator.userAgent)

if (mac) {
  mount("[data-mod]", (key) => {
    key.textContent = "⌘"
  })
}

mount('[role="tablist"]', (list) => {
  const tabs = [...list.querySelectorAll<HTMLButtonElement>('[role="tab"]')]
  const select = (tab: HTMLButtonElement) => {
    for (const other of tabs) {
      const active = other === tab
      other.setAttribute("aria-selected", String(active))
      other.tabIndex = active ? 0 : -1
      const panel = document.getElementById(other.getAttribute("aria-controls") ?? "")
      if (panel) panel.hidden = !active
    }
    list.dispatchEvent(new CustomEvent("select-tab", { detail: tab.dataset.tab }))
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      const panels = document.getElementById(tab.getAttribute("aria-controls") ?? "")?.parentElement
      if (panels) grow(panels, () => select(tab))
      else select(tab)
    })
    tab.addEventListener("keydown", (event) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
      if (!step) return
      const next = tabs[(i + step + tabs.length) % tabs.length]
      next.click()
      next.focus()
    })
  })
})

mount("[data-search-input]", (box) => {
  const input = box.querySelector("input")!
  box.querySelector("[data-clear]")!.addEventListener("click", () => {
    input.value = ""
    input.dispatchEvent(new Event("input", { bubbles: true }))
    input.focus()
  })
})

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
