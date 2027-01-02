function build(cards: number[]) {
  return `${cards.length}\n${cards.join(" ")}`
}

function list(length: number, card: (i: number) => number) {
  return Array.from({ length }, (_, i) => card(i))
}

function small(random: Random) {
  const top = random(1, 9)
  const low = random(0, 1) ? -top : 0
  return build(list(random(1, 9), () => (random(0, 2) ? random(low, top) : 2 ** random(0, 4))))
}

function large(random: Random) {
  return build(list(200000, () => random(-50000, 50000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build([5]),
    build([0, 0]),
    build([0, 0, 0]),
    build([-1, -2]),
    build([1, -2]),
    build([2, 1, 4, 2]),
    build([top, top / 2, -top, -top / 2]),
    build(list(n, () => 0)),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => n / 2 - i)),
    build(list(n, (i) => 2 ** (i % 30))),
    build(list(n, (i) => (i % 2 ? 3 : 6) * (i % 4 < 2 ? 1 : -1))),
    build(list(n, () => random(-top, top))),
    build(list(1400, () => random(-60, 60))),
  ]
}
