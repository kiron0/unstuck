function build(n: number, roads: number[][]) {
  return `${n} ${roads.length}\n${roads.map((road) => road.join(" ")).join("\n")}`
}

function scatter(random: Random, n: number, m: number, most: number, ahead = n) {
  return build(
    n,
    Array.from({ length: m }, () => {
      while (true) {
        const from = random(1, n)
        const to = from + random(-3, ahead)
        if (to !== from && to >= 1 && to <= n) return [from, to, random(1, most)]
      }
    }),
  )
}

function small(random: Random) {
  const n = random(2, 6)
  return scatter(random, n, random(1, 12), random(1, 4))
}

function large(random: Random) {
  return scatter(random, 100000, 200000, 2, 3)
}

function edges(random: Random) {
  const list = (length: number, road: (i: number) => number[]) => Array.from({ length }, (_, i) => road(i))
  return [
    "2 1\n1 2 10000",
    "2 1\n2 1 5",
    "3 3\n1 3 10\n1 2 1\n2 3 1",
    "3 4\n1 3 5\n1 2 2\n2 3 3\n3 1 1",
    build(2, list(200000, () => [1, 2, 9])),
    build(100000, list(199998, (i) => [(i >> 1) + 1, (i >> 1) + 2, 10000])),
    build(99997, list(199992, (i) => {
      const at = 2 * (i >> 2) + 1
      return [[at, at + 1, 1], [at + 1, at + 2, 1], [at, at + 2, 2], [at + 2, at, 1]][i % 4]
    })),
    build(1000, list(200000, () => [random(1, 999), 1000, random(1, 10000)])),
    build(400, [...list(399, (i) => [i + 1, i + 2, 1]), ...list(398, (i) => [1, 400 - i, 10000 - i])]),
    scatter(random, 100000, 200000, 10000, 40),
    scatter(random, 500, 200000, 3, 30),
  ]
}
