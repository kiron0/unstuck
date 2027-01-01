const WIDTH = 6
const NOWHERE = 26

const row = (letter: number) => Math.floor(letter / WIDTH)
const column = (letter: number) => letter % WIDTH

function distance(a: number, b: number) {
  if (a === NOWHERE) return 0
  return Math.abs(row(a) - row(b)) + Math.abs(column(a) - column(b))
}

function solve(input: string) {
  const letters = [...input.trim()].map((letter) => letter.charCodeAt(0) - 97)
  let costs = new Array<number>(NOWHERE + 1).fill(Infinity)
  costs[NOWHERE] = 0

  for (let i = 1; i < letters.length; i++) {
    const last = letters[i - 1]
    const next = letters[i]
    const step = distance(last, next)
    const moved = costs.map((cost) => cost + step)
    for (let other = 0; other <= NOWHERE; other++) {
      moved[last] = Math.min(moved[last], costs[other] + distance(other, next))
    }
    costs = moved
  }

  return Math.min(...costs)
}
