type Star = number[]

function build(first: Star[], second: Star[]) {
  return [String(first.length), ...first.map((star) => star.join(" ")), ...second.map((star) => star.join(" "))].join("\n")
}

function mix<T>(random: Random, list: T[]) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = result[i]
    result[i] = result[j]
    result[j] = item
  }
  return result
}

function sky(random: Random, n: number, top: number) {
  const places = new Set<string>()
  while (places.size < n) places.add(`${random(-top, top)} ${random(-top, top)}`)
  return [...places].map((place) => place.split(" ").map(Number))
}

function moved(random: Random, stars: Star[], a: number, b: number, shift: number) {
  const dx = random(-shift, shift)
  const dy = random(-shift, shift)
  return stars.map(([x, y]) => [x * a - y * b + dx, x * b + y * a + dy])
}

function small(random: Random) {
  const n = random(2, 5)
  const stars = sky(random, n, random(1, 3))
  const kind = random(0, 5)
  if (kind === 0) return build(stars, sky(random, n, 2))
  if (kind === 1) return build(stars, mix(random, stars.map(([x, y]) => [-x, y])))
  const [a, b] = [[1, 0], [0, 1], [-1, 0], [0, -1]][random(0, 3)]
  if (kind === 2) return build(stars, mix(random, moved(random, stars, 2 * a, 2 * b, 5)))
  if (kind === 3) return build(mix(random, moved(random, stars, 3, 4, 5)), mix(random, moved(random, stars, 5 * a, 5 * b, 5)))
  return build(stars, mix(random, moved(random, stars, a, b, 5)))
}

function grid(size: number) {
  return Array.from({ length: size * size }, (_, i) => [i % size, Math.floor(i / size)])
}

function large(random: Random) {
  if (random(0, 2) === 0) return build(mix(random, grid(10)), mix(random, moved(random, grid(10), 0, 1, 9000)))
  const stars = sky(random, 100, 900)
  return build(mix(random, moved(random, stars, 3, 4, 1000)), mix(random, moved(random, stars, 5, 0, 1000)))
}

function edges(random: Random) {
  const top = 10000
  const stars = sky(random, 100, 1000)
  const square = [[0, 0], [1, 0], [1, 1], [0, 1]]
  return [
    build([[0, 0], [1, 0]], [[0, 0], [0, 1]]),
    build([[0, 0], [1, 0], [0, 2]], [[0, 0], [2, 0], [0, 4]]),
    build([[0, 0], [1, 0], [0, 2]], [[0, 0], [-1, 0], [0, 2]]),
    build(square, mix(random, square)),
    build([[0, 0], ...square.map(([x, y]) => [2 * x - 1, 2 * y - 1])], [[5, 5], [6, 6], [4, 4], [4, 6], [6, 4]]),
    build([[-top, -top], [top, top]], [[top, -top], [-top, top]]),
    build([[-top, -top], [top, top], [top, -top]], [[top, -top], [-top, top], [-top, -top]]),
    build(grid(10), mix(random, grid(10))),
    build(mix(random, grid(10)), mix(random, moved(random, grid(10), 1, 0, 100).map(([x, y], i) => (i === 99 ? [x + 1, y] : [x, y])))),
    build(Array.from({ length: 100 }, (_, i) => [i, 0]), Array.from({ length: 100 }, (_, i) => [5, i - 50])),
    build(stars, mix(random, stars.map(([x, y]) => [-x, y]))),
    build(mix(random, moved(random, stars, 4, -3, 3000)), mix(random, moved(random, stars, 0, 5, 3000))),
    build(stars, mix(random, moved(random, stars, 2, 0, 100))),
  ]
}
