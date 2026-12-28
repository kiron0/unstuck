import { grow } from "@/scripts/grow.ts"
import { mount } from "@/scripts/mount.ts"

interface Step {
  left: number
  right: number
  text: string
}

mount("[data-hero]", (demo, signal) => {
  const street = demo.querySelector<HTMLElement>("[data-street]")!
  const frame = demo.querySelector<HTMLElement>("[data-window]")!
  const caption = demo.querySelector<HTMLElement>("[data-caption]")!
  const lamps = [...demo.querySelectorAll<HTMLElement>("[data-lantern]")]
  const colours = JSON.parse(street.dataset.street!) as number[]

  const steps: Step[] = []
  const count = [0, 0, 0, 0]
  let present = 0
  let left = 0
  let best = Infinity
  let bestLeft = 0
  colours.forEach((colour, right) => {
    if (count[colour]++ === 0) present++
    steps.push({ left, right, text: present === 3 ? "All three colours. Can it be shorter?" : `Grow right, ${present} of 3 colours` })
    while (present === 3) {
      if (right - left + 1 < best) {
        best = right - left + 1
        bestLeft = left
      }
      if (--count[colours[left]] === 0) present--
      left++
      steps.push({ left, right, text: present === 3 ? `Shrink left, best so far ${best}` : `A colour is gone, best so far ${best}` })
    }
  })
  steps.push({ left: bestLeft, right: bestLeft + best - 1, text: `Best stretch: ${best} lanterns` })

  const show = ({ left, right, text }: Step) => {
    const width = 100 / colours.length
    frame.style.left = `${left * width}%`
    frame.style.width = `${(right - left + 1) * width}%`
    caption.textContent = text
    lamps.forEach((lamp, i) => lamp.toggleAttribute("data-lit", i >= left && i <= right))
  }

  let timer = 0
  let wait = 0
  const play = () => {
    clearTimeout(wait)
    clearInterval(timer)
    let at = 0
    show(steps[at])
    timer = window.setInterval(() => {
      show(steps[++at])
      if (at === steps.length - 1) clearInterval(timer)
    }, 650)
  }
  show(steps.at(-1)!)
  demo.querySelector("[data-play]")!.addEventListener("click", play)
  wait = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : window.setTimeout(play, 900)
  signal.addEventListener("abort", () => {
    clearTimeout(wait)
    clearInterval(timer)
  })

  const panels = demo.querySelector<HTMLElement>("[data-panels]")!
  const card = panels.parentElement!
  const wide = matchMedia("(min-width: 64rem)")
  let width = 0
  let tallest = 0
  const sizes = new ResizeObserver(() => {
    if (card.offsetWidth !== width) tallest = 0
    width = card.offsetWidth
    tallest = Math.max(tallest, card.offsetHeight)
    card.parentElement!.style.minHeight = wide.matches ? `${tallest}px` : ""
  })
  sizes.observe(card)
  signal.addEventListener("abort", () => sizes.disconnect())

  const quiz = demo.querySelector<HTMLElement>("[data-quiz-answer]")!
  const options = [...quiz.querySelectorAll<HTMLButtonElement>("[data-option]")]
  for (const option of options) {
    option.addEventListener("click", () => {
      const right = option.dataset.option === quiz.dataset.quizAnswer
      option.dataset.mark = right ? "right" : "wrong"
      if (right) grow(panels, () => (quiz.querySelector<HTMLElement>("[data-tell]")!.hidden = false))
    })
  }

  const say = demo.querySelector<HTMLElement>("[data-say]")!
  const lines = [...demo.querySelectorAll<HTMLButtonElement>("[data-line]")]
  for (const line of lines) {
    line.addEventListener("click", () => {
      lines.forEach((other) => delete other.dataset.mark)
      line.dataset.mark = line.dataset.bug === undefined ? "wrong" : "right"
      grow(panels, () => (say.textContent = line.dataset.line!))
    })
  }
})
