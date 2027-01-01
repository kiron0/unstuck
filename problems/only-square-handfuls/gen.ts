function build(piles: number[]) {
  return `${piles.length}\n${piles.join(" ")}`
}

function list(length: number, pile: (i: number) => number) {
  return Array.from({ length }, (_, i) => pile(i))
}

function small(random: Random) {
  return build(list(random(1, 8), () => random(1, 200)))
}

function large(random: Random) {
  return build(list(1000, () => random(1, 300000)))
}

function edges(random: Random) {
  const top = 300000
  return [
    build([1]),
    build([2]),
    build([6]),
    build(list(100, (i) => i + 1)),
    build([top]),
    build(list(1000, (i) => top - i)),
    build(list(1000, () => top)),
    build(list(547, (i) => (i + 1) ** 2)),
    build(list(1000, (i) => i + 1)),
    build(list(1000, () => random(1, 3000))),
  ]
}
