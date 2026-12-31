function build(n: number, m: number, pairs: number[][]) {
  return [`${n} ${m} ${pairs.length}`, ...pairs.map((pair) => pair.join(" "))].join("\n")
}

function list(length: number, pair: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => pair(i))
}

function mix<Item>(random: Random, items: Item[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = items[i]
    items[i] = items[j]
    items[j] = item
  }
  return items
}

function small(random: Random) {
  const n = random(1, 8)
  const m = random(1, 8)
  return build(n, m, list(random(1, 14), () => [random(1, n), random(1, m)]))
}

function large(random: Random) {
  return build(50000, 50000, list(200000, () => [random(1, 50000), random(1, 50000)]))
}

function edges(random: Random) {
  const n = 50000
  return [
    "1 1 1\n1 1",
    "2 1 3\n1 1\n2 1\n2 1",
    build(n, n, [...list(n - 1, (i) => [i + 1, i + 1]), ...list(n - 1, (i) => [i + 1, i + 2]), [n, 1]]),
    build(n, n, [[1, 1], ...list(n - 1, (i) => [i + 2, i + 1]), ...list(n - 1, (i) => [i + 2, i + 2])]),
    build(n, n, list(n, (i) => [i + 1, 1])),
    build(n, 400, list(200000, () => [random(1, n), random(1, 400)])),
    build(447, 447, list(199809, (i) => [Math.floor(i / 447) + 1, (i % 447) + 1])),
    build(n, n, list(100000, () => [random(1, n), random(1, n)])),
    build(n, n, mix(random, list(150000, (i) => [(i % n) + 1, Math.min(n, (i % n) + random(1, 3))]))),
    build(150, 10, list(60, () => [random(1, 150), random(1, 10)])),
    build(12, 10, list(26, () => [random(1, 12), random(1, 10)])),
    build(49770, 49770, Array.from({ length: 315 }, (_, size) => size).flatMap((size) => {
      const start = (size * (size + 1)) / 2
      return [
        ...list(size + 1, (i) => [start + i + 1, start + i + 1]),
        ...list(size, (i) => [start + i + 1, start + i + 2]),
      ]
    })),
  ]
}
