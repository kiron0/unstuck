function build(piles: number[]) {
  return `${piles.length}\n${piles.join(" ")}`
}

function list(length: number, pile: (i: number) => number) {
  return Array.from({ length }, (_, i) => pile(i))
}

function small(random: Random) {
  const top = random(1, 300)
  return build(list(random(1, 10), () => (random(0, 2) ? random(1, top) : 2 ** random(0, 8))))
}

function large(random: Random) {
  return build(list(10000, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const top = 1000000000
  return [
    build([1]),
    build([2]),
    build([8]),
    build([16, 32]),
    build([top]),
    build([top - 1, top - 2, top - 3]),
    build(list(30, (i) => 2 ** i)),
    build(list(28, (i) => 3 * 2 ** i)),
    build(list(28, (i) => 2 ** (i + 2) - 2)),
    build(list(2000, (i) => i + 1)),
    build(list(10000, (i) => top - i)),
    build(list(10000, () => 2 ** random(0, 29))),
  ]
}
