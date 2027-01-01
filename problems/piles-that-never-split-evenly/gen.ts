function build(piles: number[]) {
  return `${piles.length}\n${piles.join(" ")}`
}

function list(length: number, pile: (i: number) => number) {
  return build(Array.from({ length }, (_, i) => pile(i)))
}

function small(random: Random) {
  const n = random(1, 4)
  const most = n === 1 ? 24 : n === 2 ? 14 : 8
  return list(n, () => random(1, most))
}

function large(random: Random) {
  return list(100000, () => random(1, 3000))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1\n1",
    "1\n2",
    "1\n3",
    "2\n3 3",
    "2\n1 2",
    "1\n3000",
    "1\n2999",
    "1\n1222",
    list(n, () => 3000),
    list(n - 1, () => 2998),
    list(n, () => random(1, 2)),
    list(n, (i) => (i % 3000) + 1),
    list(3000, (i) => i + 1),
    list(n, () => random(2990, 3000)),
  ]
}
