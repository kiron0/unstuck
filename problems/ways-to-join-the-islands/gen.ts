function build(n: number, bridges: number[][]) {
  return [`${n} ${bridges.length}`, ...bridges.map((bridge) => bridge.join(" "))].join("\n")
}

function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function pair(random: Random, low: number, high: number) {
  const a = random(low, high)
  const b = random(low, high - 1)
  return [a, b >= a ? b + 1 : b]
}

function small(random: Random) {
  const n = random(2, 6)
  return build(n, list(random(1, 11), () => pair(random, 1, n)))
}

function large(random: Random) {
  return build(200, list(20000, () => pair(random, 1, 200)))
}

function edges(random: Random) {
  const n = 200
  const all = list(n, (i) => list(i, (j) => [i + 1, j + 1])).flat()
  return [
    "2 1\n2 1",
    "3 1\n1 3",
    build(2, list(20000, () => [1, 2])),
    build(n, all),
    build(n, list(n - 1, (i) => [i + 1, i + 2])),
    build(n, list(n, (i) => [i + 1, ((i + 1) % n) + 1])),
    build(n, list(20000, (i) => [1 + (i % 100), 101 + Math.floor(i / 100) % 100])),
    build(n, list(20000, (i) => (i % 2 ? pair(random, 1, 100) : pair(random, 101, 200)))),
    build(n, list(400, () => pair(random, 1, n))),
    build(n, [...list(n - 1, (i) => [i + 1, i + 2]), ...list(n - 14, (i) => [i + 1, i + 15])]),
    build(7, list(14, () => pair(random, 1, 7))),
    build(5, list(14, () => pair(random, 1, 5))),
  ]
}
