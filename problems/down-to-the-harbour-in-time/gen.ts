function build(n: number, g: number, s: number, paths: number[][]) {
  return [[n, paths.length, g, s], ...paths].map((line) => line.join(" ")).join("\n")
}

function path(random: Random, n: number, wide: number, long: number) {
  const a = random(1, n)
  const b = random(1, n - 1)
  return [a, b >= a ? b + 1 : b, random(1, wide), random(1, long)]
}

function list(length: number, item: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const n = random(2, 4)
  const long = random(1, 3)
  return build(n, random(1, 12), random(1, 5), list(random(1, 5), (i) => (i === 0 && random(0, 1) ? [1, n, random(1, 3), random(1, long)] : path(random, n, 3, long))))
}

function large(random: Random) {
  const n = random(6, 50)
  const wide = [2, 10, 100][random(0, 2)]
  const long = random(1, 12)
  const layers = random(0, 1)
  return build(
    n,
    1000,
    50,
    list(100, () => {
      if (!layers) return path(random, n, wide, long)
      const a = random(1, n - 1)
      return [a, Math.min(n, a + random(1, 4)), random(1, wide), random(1, long)]
    }),
  )
}

function edges(random: Random) {
  return [
    build(2, 1, 1, [[1, 2, 1, 1]]),
    build(2, 3, 3, [[1, 2, 1, 1]]),
    build(2, 9, 5, [[1, 2, 2, 5]]),
    build(2, 9, 4, [[1, 2, 2, 5]]),
    build(2, 9, 5, [[2, 1, 2, 1]]),
    build(3, 5, 4, [[1, 2, 5, 1], [2, 3, 1, 1]]),
    build(3, 1000, 50, [[1, 2, 100, 1], [2, 3, 7, 1]]),
    build(2, 1000, 50, [[1, 2, 100, 1]]),
    build(50, 1000, 50, list(49, (i) => [i + 1, i + 2, 100, 1])),
    build(50, 1000, 50, [...list(49, (i) => [i + 1, i + 2, 3, 1]), ...list(48, (i) => [i + 1, i + 3, 3, 2])]),
    build(50, 1000, 50, [...list(48, (i) => [1, i + 2, 1, random(1, 20)]), ...list(48, (i) => [i + 2, 50, 1, random(1, 20)])]),
    build(4, 20, 5, [[1, 2, 2, 1], [1, 3, 1, 1], [2, 3, 2, 1], [2, 4, 1, 1], [3, 4, 2, 1]]),
  ]
}
