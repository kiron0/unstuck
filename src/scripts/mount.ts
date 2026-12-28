export function mount(selector: string, setup: (root: HTMLElement, signal: AbortSignal) => void) {
  document.addEventListener("astro:page-load", () => {
    const page = new AbortController()
    document.addEventListener("astro:before-swap", () => page.abort(), { once: true })
    for (const root of document.querySelectorAll<HTMLElement>(selector)) setup(root, page.signal)
  })
}
