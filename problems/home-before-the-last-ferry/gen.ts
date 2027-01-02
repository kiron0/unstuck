function build(t: number, fees: number[], roads: number[][]) {
  return [[fees.length, roads.length, t], fees, ...roads].map((line) => line.join(" ")).join("\n")
}

function list<T>(length: number, item: (i: number) => T) {
  return Array.from({ length }, (_, i) => item(i))
}

function road(random: Random, n: number, top: number) {
  const a = random(1, n)
  const b = random(1, n - 1)
  return [a, b >= a ? b + 1 : b, random(1, top)]
}

function small(random: Random) {
  const n = random(2, 6)
  const top = random(1, 9)
  return build(random(1, 3 * top), list(n, () => random(1, 9)), list(random(1, 10), () => road(random, n, top)))
}

function large(random: Random) {
  const n = random(20, 400)
  const top = random(1, 60)
  return build(1000, list(n, () => random(1, 1000)), list(1000, () => road(random, n, top)))
}

function edges(random: Random) {
  return [
    build(5, [1, 1], [[1, 2, 5]]),
    build(4, [1, 1], [[1, 2, 5]]),
    build(1, [1000, 1000], [[2, 1, 1]]),
    build(1000, [3, 4, 5], [[1, 2, 7]]),
    build(10, [1, 9, 1], [[1, 3, 11], [1, 3, 10], [1, 2, 1], [2, 3, 1]]),
    build(6, [1, 1, 5, 1], [[1, 2, 3], [2, 4, 4], [1, 3, 2], [3, 4, 4]]),
    build(999, list(1000, () => 1), list(999, (i) => [i + 1, i + 2, 1])),
    build(998, list(1000, () => 1), list(999, (i) => [i + 1, i + 2, 1])),
    build(1000, list(501, (i) => (i % 2 ? 1 : 1000)), [...list(500, (i) => [i + 1, i + 2, 1]), ...list(499, (i) => [i + 1, i + 3, 3])]),
    build(1000, list(30, (i) => i + 1), list(1000, () => road(random, 30, 3))),
    build(1000, list(2, () => 1000), list(1000, (i) => [1, 2, 1000 - i])),
  ]
}
