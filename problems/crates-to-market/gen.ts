function build(n: number, k: number, roads: number[][]) {
  return `${n} ${roads.length} ${k}\n${roads.map((road) => road.join(" ")).join("\n")}`
}

function road(random: Random, n: number, room: number, price: number) {
  const a = random(1, n)
  return [a, ((a + random(1, n - 1) - 1) % n) + 1, random(1, room), random(1, price)]
}

function forward(random: Random, n: number, room: number, price: number, reach = n) {
  const a = random(1, n - 1)
  return [a, random(a + 1, Math.min(n, a + reach)), random(1, room), random(1, price)]
}

function small(random: Random) {
  const n = random(2, 5)
  const way = random(0, 3) ? forward : road
  return build(n, random(1, 3), Array.from({ length: random(1, 7) }, () => way(random, n, 2, 10)))
}

function large(random: Random) {
  const n = 200
  return build(n, 100, Array.from({ length: 1000 }, () => forward(random, n, 30, 1000, 12)))
}

function edges(random: Random) {
  const line = Array.from({ length: 499 }, (_, i) => [i + 1, i + 2, 100, 1000])
  const list = (length: number, next: (i: number) => number[]) => Array.from({ length }, (_, i) => next(i))
  return [
    "2 1 1\n1 2 1 1",
    "2 1 2\n1 2 1 1",
    "2 1 1\n2 1 5 5",
    "4 5 2\n1 2 1 1\n1 3 1 5\n2 3 1 1\n2 4 1 5\n3 4 1 1",
    build(500, 100, line),
    build(500, 100, [...line, ...line.map(([a, b]) => [b, a, 1000, 1])]),
    build(2, 100, list(1000, () => [1, 2, 1, random(1, 1000)])),
    build(500, 100, [...list(499, (i) => [i + 1, i + 2, 50, 1]), ...list(500, () => forward(random, 500, 3, 1000, 40))]),
    build(60, 100, list(1000, () => road(random, 60, 5, 1000))),
    build(102, 100, [...list(100, (i) => [1, i + 2, 1, random(1, 1000)]), ...list(100, (i) => [i + 2, 102, 1, random(1, 1000)]), ...list(800, () => road(random, 102, 2, 300))]),
    build(5, 3, list(7, () => forward(random, 5, 3, 20))),
    build(5, 2, list(7, () => forward(random, 5, 1, 20))),
  ]
}
