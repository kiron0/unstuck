const softness = 160
const duration = 640
const glide = "cubic-bezier(0.22, 1, 0.36, 1)"
const reduced = matchMedia("(prefers-reduced-motion: reduce)")
const canWipe = CSS.supports("view-transition-class", "wipe")
const tints = ["sky", "quiet"]

interface Layer {
  name: string
  top: number
  still: boolean
}

let named: HTMLElement[] = []
let previous: Layer[] = []
let shades: number[] = []

const clear = () => {
  for (const element of named) {
    element.style.removeProperty("view-transition-name")
    element.style.removeProperty("view-transition-class")
  }
  named = []
}

const nameLayers = (kind: "previous" | "next"): Layer[] => {
  const parts = document.querySelectorAll<HTMLElement>("main [data-layer]")
  const layers = [...(parts.length ? parts : document.querySelectorAll<HTMLElement>("main")), document.querySelector<HTMLElement>("body > footer")!]
  return layers.flatMap((element, i) => {
    const { top, bottom, width } = element.getBoundingClientRect()
    if (!width || top > innerHeight || bottom < 0) return []
    const name = `${kind}-${i}`
    element.style.setProperty("view-transition-name", name)
    element.style.setProperty("view-transition-class", element.dataset.layer === "still" ? `${kind} still` : kind)
    named.push(element)
    return [{ name, top, still: element.dataset.layer === "still" }]
  })
}

const wipe = (layers: Layer[], side: "old" | "new", shift: number[], underneath = false) => {
  const header = document.querySelector("[data-header]")!.getBoundingClientRect().height
  for (const { name, top, still } of layers) {
    const pseudoElement = `::view-transition-${side}(${name})`
    const end = `${innerHeight + softness - top}px`
    const start = still && underneath ? end : `${header - 60 - top}px`
    document.documentElement.animate(
      { "--edge": [start, end] } as PropertyIndexedKeyframes,
      { duration, easing: "cubic-bezier(0.35, 0.15, 0.25, 1)", fill: "both", pseudoElement },
    )
    if (still) continue
    document.documentElement.animate({ translate: shift.map((distance) => `0 ${distance}px`) }, { duration, easing: glide, fill: "both", pseudoElement })
  }
}

const readShades = () => tints.map((name) => Number(getComputedStyle(document.querySelector(`[data-tint="${name}"]`)!).opacity))

const movePill = () => {
  const links = [...document.querySelectorAll<HTMLAnchorElement>("[data-nav] a")]
  const before = links.find((link) => link.hasAttribute("aria-current"))
  const now = links.find((link) => location.pathname.startsWith(new URL(link.href).pathname))
  if (before === now) return
  const from = before?.getBoundingClientRect()
  before?.removeAttribute("aria-current")
  now?.setAttribute("aria-current", "page")
  const pill = now?.querySelector("[data-pill]")
  if (!pill || reduced.matches) return
  const to = pill.getBoundingClientRect()
  pill.animate(
    from
      ? [
          { transform: `translateX(${from.x - to.x}px)`, width: `${from.width}px` },
          { transform: "none", width: `${to.width}px` },
        ]
      : [{ opacity: 0 }, { opacity: 1 }],
    { duration: 420, easing: glide },
  )
}

const dialogsClosed = () =>
  Promise.allSettled([...document.querySelectorAll("dialog")].flatMap((dialog) => dialog.getAnimations().map(({ finished }) => finished)))

document.addEventListener("astro:before-preparation", (event) => {
  const load = event.loader
  event.loader = async () => {
    await Promise.all([load(), dialogsClosed()])
    if (event.newDocument.querySelector("[data-workspace]")) await Promise.race([import("@/scripts/editor.ts"), new Promise((resolve) => setTimeout(resolve, 300))])
    clear()
    previous = []
    shades = readShades()
    if (canWipe && !reduced.matches && event.from.pathname !== event.to.pathname) previous = nameLayers("previous")
  }
})

let transition: ViewTransition | undefined

document.addEventListener("astro:before-swap", ({ newDocument, viewTransition }) => {
  newDocument.documentElement.dataset.visited = ""
  transition = viewTransition
})

document.addEventListener("astro:after-swap", () => {
  movePill()
  clear()
  if (!previous.length || !transition) return
  readShades().forEach((shade, i) => {
    if (shade !== shades[i]) document.querySelector(`[data-tint="${tints[i]}"]`)!.animate({ opacity: [shades[i], shade] }, { duration, easing: "ease-in-out" })
  })
  const old = previous
  const next = nameLayers("next")
  const mine = named
  transition.ready
    .then(() => {
      wipe(old, "old", [0, -14])
      wipe(
        next,
        "new",
        [26, 0],
        old.some((one) => one.still && next.some((other) => other.still && Math.abs(one.top - other.top) < 1)),
      )
    })
    .catch(() => {})
  void transition.finished.finally(() => {
    if (named === mine) clear()
  })
})
