function build(piles: number[]) {
  return `${piles.length}\n${piles.join(" ")}`
}

function row(random: Random, n: number, most: number) {
  return Array.from({ length: n }, () => random(0, most))
}

function small(random: Random) {
  return build(row(random, random(1, 9), random(1, 20)))
}

function large(random: Random) {
  return build(row(random, 200000, 1000000000))
}

function edges(random: Random) {
  return [
    build([0]),
    build([0, 0, 0]),
    build(Array.from({ length: 200000 }, (_, i) => (i < 100000 ? 1000000000 : 0))),
    build(Array.from({ length: 200000 }, (_, i) => 1000000000 - 5000 * i)),
    build(Array.from({ length: 200000 }, () => 0)),
    build(Array.from({ length: 200000 }, (_, i) => i * 3 + random(0, 1000))),
    build(row(random, 1000, 700)),
    build(row(random, 1000, 1000000000)),
  ]
}
