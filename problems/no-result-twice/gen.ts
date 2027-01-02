function build(cards: number[][]) {
  return `${cards.length}\n${cards.map((card) => card.join(" ")).join("\n")}`
}

function list(length: number, card: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => card(i))
}

function small(random: Random) {
  const top = random(1, 4)
  return build(list(random(1, 8), () => [random(-top, top), random(-top, top)]))
}

function large(random: Random) {
  const top = [30, 45, 60, 1000000][random(0, 3)]
  return build(list(2000, () => [random(-top, top), random(-top, top)]))
}

function edges(random: Random) {
  const n = 2000
  const top = 1000000
  return [
    build([[0, 0]]),
    build([[0, 0], [0, 0]]),
    build([[2, 2], [2, 2], [2, 2]]),
    build([[1, 2], [1, 2], [2, 1], [2, 1]]),
    build([[1, 0], [0, 1], [-1, 0], [0, -1]]),
    build(list(n, () => [top, -top])),
    build(list(n, () => [0, 0])),
    build(list(n, (i) => [i, 0])),
    build(list(n, (i) => [n - i, 1])),
    build(list(n, (i) => [Math.floor(i / 2), 1])),
    build(list(n, (i) => [(i % 45) - 22, (Math.floor(i / 45) % 45) - 22])),
    build(list(n, () => [random(-500, 500), 1])),
  ]
}
