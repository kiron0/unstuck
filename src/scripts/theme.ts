(() => {
  const system = matchMedia("(prefers-color-scheme: dark)")
  const read = () => {
    try {
      const saved = localStorage.getItem("theme")
      if (saved) return saved === "dark"
    } catch {}
    return system.matches
  }
  const layout = () => {
    try {
      if (localStorage.getItem("unstuck:layout") === "grid") return "grid"
    } catch {}
    return "list"
  }
  let dark = read()

  const apply = (page: Document) => {
    page.documentElement.classList.toggle("dark", dark)
    page.documentElement.dataset.layout = layout()
    page.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#1b2256" : "#bccbf6")
  }

  const change = (next: boolean, origin?: Element) => {
    const root = document.documentElement
    const swap = () => {
      dark = next
      apply(document)
    }
    if (!origin || !document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return swap()
    const { left, top, width, height } = origin.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    root.style.setProperty("--reveal-at", `${x}px ${y}px`)
    root.style.setProperty("--reveal-size", `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`)
    root.classList.add("theme-change")
    document.startViewTransition(swap).finished.finally(() => root.classList.remove("theme-change"))
  }

  apply(document)
  system.addEventListener("change", () => change(read()))
  document.addEventListener("astro:before-swap", (event) => apply(event.newDocument))
  document.addEventListener("click", (event) => {
    const button = (event.target as Element).closest("[data-theme-toggle]")
    if (!button || document.documentElement.classList.contains("theme-change")) return
    const next = !dark
    try {
      if (next === system.matches) localStorage.removeItem("theme")
      else localStorage.setItem("theme", next ? "dark" : "light")
    } catch {}
    change(next, button)
  })
})()
