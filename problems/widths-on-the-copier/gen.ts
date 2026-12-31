function build(n: number, factors: number[]) {
  return `${n} ${factors.length}\n${factors.join(" ")}`
}

function pick(random: Random, k: number, low: number, high: number) {
  const factors = new Set<number>()
  while (factors.size < k) factors.add(random(low, high))
  return [...factors]
}

function small(random: Random) {
  const k = random(1, 4)
  return build(random(1, k === 1 ? 13 : 30), pick(random, k, 2, k === 1 ? 12 : 8))
}

function large(random: Random) {
  return build(100000, pick(random, 50, 2, 100))
}

function edges(random: Random) {
  const all = Array.from({ length: 50 }, (_, i) => i + 2)
  return [
    "1 1\n100",
    "50 1\n2",
    "8 1\n100",
    "750 2\n2 3",
    "36 2\n99 100",
    build(100000, all),
    build(100000, all.map((factor) => factor + 49)),
    build(5000, [2, 3, 5, 7]),
    build(700, [2, 4, 8, 16, 3, 6, 12]),
    build(800, pick(random, 50, 2, 100)),
  ]
}
