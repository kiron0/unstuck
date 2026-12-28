import { mount } from "@/scripts/mount.ts"

const reduced = matchMedia("(prefers-reduced-motion: reduce)")
const chosen = '[aria-selected="true"], [aria-pressed="true"], [aria-current="page"]'

const bounce = Array.from({ length: 31 }, (_, i) => {
  const time = i / 30
  const swing = 8.5 * time
  return (1 - Math.exp(-7.6 * time) * (Math.cos(swing) + 0.89 * Math.sin(swing))).toFixed(3)
})
const settle = "cubic-bezier(0.22, 1, 0.36, 1)"
const spring = CSS.supports("transition-timing-function", "linear(0, 1)") ? `linear(${bounce.join(", ")}, 1)` : settle

const createThumb = (track: HTMLElement) => {
  const thumb = document.createElement("span")
  thumb.className = "glass"
  thumb.ariaHidden = "true"
  track.prepend(thumb)
  return thumb
}

mount("[data-glass]", (track, signal) => {
  const old = track.querySelector<HTMLElement>(":scope > .glass")
  const thumb = old ?? createThumb(track)
  let left = thumb.style.left
  let right = thumb.style.right

  const place = (moves: boolean) => {
    const item = track.querySelector<HTMLElement>(chosen)
    const wasHidden = thumb.hidden || !left
    thumb.hidden = !item?.offsetWidth
    if (!item?.offsetWidth) return
    const next = [`${item.offsetLeft}px`, `${track.clientWidth - item.offsetLeft - item.offsetWidth}px`]
    if (next[0] === left && next[1] === right) return
    const from = getComputedStyle(thumb)
    const start = [from.left, from.right]
    for (const animation of thumb.getAnimations()) animation.cancel()
    const forward = parseFloat(next[0]) > parseFloat(start[0])
    ;[left, right] = next
    Object.assign(thumb.style, { left, right })
    if (!moves || reduced.matches) return
    if (wasHidden) {
      thumb.animate({ opacity: [0, 1] }, { duration: 200 })
      return
    }
    thumb.animate({ left: [start[0], left] }, { duration: forward ? 620 : 460, easing: parseFloat(left) < 8 ? settle : spring })
    thumb.animate({ right: [start[1], right] }, { duration: forward ? 460 : 620, easing: parseFloat(right) < 8 ? settle : spring })
    thumb.animate({ scale: ["1", "1.03 1.12", "1"] }, { duration: 460, easing: "ease-in-out" })
  }

  place(old !== null)
  track.dataset.glass = "on"
  const changes = new MutationObserver(() => place(true))
  changes.observe(track, { subtree: true, attributeFilter: ["aria-selected", "aria-pressed", "aria-current"] })
  const sizes = new ResizeObserver(() => {
    if (!thumb.getAnimations().length) place(false)
  })
  for (const box of [track, ...track.querySelectorAll<HTMLElement>("button, a")]) sizes.observe(box)
  signal.addEventListener("abort", () => {
    changes.disconnect()
    sizes.disconnect()
  })
})
