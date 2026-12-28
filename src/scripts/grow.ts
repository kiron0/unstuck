const reduced = matchMedia("(prefers-reduced-motion: reduce)")

export function grow(box: HTMLElement, change: () => void) {
  const from = box.offsetHeight
  for (const animation of box.getAnimations()) animation.cancel()
  change()
  const to = box.offsetHeight
  if (reduced.matches || !from || from === to) return
  box.animate({ height: [`${from}px`, `${to}px`], overflow: ["clip", "clip"] }, { duration: 380, easing: "cubic-bezier(0.22, 1, 0.36, 1)" })
}
