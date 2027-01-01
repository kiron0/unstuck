function build(n: number, start: number, roads: number[][]) {
  return [[n, roads.length, start], ...roads].map((line) => line.join(" ")).join("\n")
}

function list(length: number, road: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => road(i))
}

function mix(random: Random, roads: number[][]) {
  for (let i = roads.length - 1; i > 0; i--) {
    const j = random(0, i)
    const road = roads[i]
    roads[i] = roads[j]
    roads[j] = road
  }
  return roads
}

function connected(random: Random, n: number, more: number, longest: number, reach: number) {
  const roads = list(n - 1, (i) => [i + 2, random(Math.max(1, i + 2 - reach), i + 1), random(1, longest)])
  for (let i = 0; n > 1 && i < more; i++) {
    const a = random(1, n)
    const b = random(1, n - 1)
    roads.push([a, b < a ? b : b + 1, random(1, longest)])
  }
  return mix(random, roads)
}

function small(random: Random) {
  const n = random(1, 6)
  return build(n, random(1, n), connected(random, n, random(0, 4), random(1, 6), n))
}

function large(random: Random) {
  const n = 100000
  return build(n, random(1, n), connected(random, n, n, 1000000000, n))
}

function edges(random: Random) {
  const n = 100000
  const top = 1000000000
  return [
    "1 0 1",
    build(2, 2, [[1, 2, 7], [2, 1, 5], [1, 2, 5]]),
    build(4, 1, [[1, 2, 1], [1, 3, 1], [2, 4, 1], [3, 4, 1]]),
    build(5, 3, [[1, 2, 5], [2, 3, 5], [3, 4, 5], [4, 5, 5], [5, 1, 5]]),
    build(n, 1, list(n - 1, (i) => [i + 1, i + 2, top])),
    build(n, n, list(n - 1, (i) => [n, i + 1, top])),
    build(n, 1, connected(random, n, n, 1, n)),
    build(n, 1, connected(random, n, n, 3, 2)),
    build(n, n / 2, connected(random, n, n, 10, 300)),
    build(300, 7, connected(random, 300, 199000, 50, 300)),
    build(n, 1, [
      ...list(n - 1, (i) => [1, i + 2, (i + 1) * 10000]),
      ...list(n - 2, (i) => [i + 2, i + 3, 10000]),
    ]),
  ]
}
