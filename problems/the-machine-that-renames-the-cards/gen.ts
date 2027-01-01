function build(cards: number[], changes: number[]) {
  return [[cards.length, changes.length], cards, changes].map((line) => line.join(" ")).join("\n")
}

function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const top = random(1, 20)
  return build(
    list(random(1, 16), () => random(0, top)),
    list(random(1, 6), () => random(0, 20)),
  )
}

function large(random: Random) {
  const top = 262143
  return build(list(200000, () => random(0, top)), list(200000, () => random(0, top)))
}

function edges(random: Random) {
  const n = 200000
  const top = 262143
  return [
    build([0], [0]),
    build([5], [5, 5, 1]),
    build([0, 0, 1, 1], [0, 1, 2]),
    build([0, 1, 2, 3, 4, 5, 6, 7], [0, 3, 8, 16]),
    build([top], [top, 1]),
    build(list(n, (i) => i), list(n, () => random(0, top))),
    build(list(n, (i) => top - i), list(n, () => top)),
    build(list(n, (i) => i), list(n, () => 0)),
    build(list(n, () => 7), list(n, (i) => i)),
    build(list(131072, (i) => i * 2), list(n, () => random(0, 1))),
    build(list(131072, (i) => i), list(n, () => 131072)),
    build(list(600, () => random(0, 900)), list(600, () => random(0, 1023))),
  ]
}
