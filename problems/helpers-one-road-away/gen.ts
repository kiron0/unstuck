function build(here: number[], needed: number[], roads: number[][]) {
  return [[here.length, roads.length], here, needed, ...roads].map((line) => line.join(" ")).join("\n")
}

function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function roads(random: Random, n: number, count: number) {
  return Array.from({ length: n > 1 ? count : 0 }, () => {
    const a = random(1, n)
    const b = random(1, n - 1)
    return [a, b < a ? b : b + 1]
  })
}

function small(random: Random) {
  const n = random(1, 5)
  let left = 7
  const here = list(n, () => {
    const count = random(0, Math.min(left, 3))
    left -= count
    return count
  })
  return build(here, list(n, () => random(0, 3)), roads(random, n, random(0, 5)))
}

function large(random: Random) {
  return build(list(100, () => random(0, 1000)), list(100, () => random(0, 1000)), roads(random, 100, 200))
}

function edges(random: Random) {
  const n = 100
  return [
    build([0], [0], []),
    build([5], [3], []),
    build([3], [5], []),
    build([2, 0], [0, 2], [[1, 2]]),
    build([0, 2], [2, 0], [[1, 2]]),
    build([2, 0, 0], [0, 0, 2], [[1, 2], [2, 3]]),
    build([1, 1, 0], [0, 1, 1], [[1, 2], [2, 3], [1, 2]]),
    build(list(n, () => 1000), list(n, () => 1000), []),
    build(list(n, (i) => (i % 2 ? 1000 : 0)), list(n, (i) => (i % 2 ? 0 : 1000)), list(n - 1, (i) => i + 1).map((i) => [i, i + 1])),
    build(list(n, (i) => (i ? 0 : 1000)), list(n, () => 10), list(n - 1, (i) => i + 2).map((i) => [1, i])),
    build(list(n, (i) => (i < 99 ? i * 10 : 0)), list(n, (i) => 1000 - i * 10), list(n - 1, (i) => i + 1).map((i) => [i + 1, i])),
    build(list(n, () => random(0, 1)), list(n, () => random(0, 1)), roads(random, n, 200)),
  ]
}
