function build(cables: number[][]) {
  return `${cables.length}\n${cables.map((cable) => cable.join(" ")).join("\n")}`
}

function scatter(random: Random, n: number, x: number, y: number, reach: number) {
  const limit = (value: number, most: number) => Math.max(-most, Math.min(most, value))
  return build(
    Array.from({ length: n }, () => {
      while (true) {
        const [x1, y1] = [random(-x, x), random(-y, y)]
        const [x2, y2] = [limit(x1 + random(-reach, reach), x), limit(y1 + random(-reach, reach), y)]
        if (x1 !== x2 || y1 !== y2) return [x1, y1, x2, y2]
      }
    }),
  )
}

function small(random: Random) {
  const kind = random(0, 4)
  if (kind === 0) return scatter(random, random(2, 6), 0, 6, 4)
  if (kind === 1) return scatter(random, random(2, 6), 6, 0, 4)
  return scatter(random, random(2, 7), random(1, 4), random(1, 4), 5)
}

function large(random: Random) {
  return scatter(random, 1500, 1000000, 1000000, 2000000)
}

function edges(random: Random) {
  const M = 1000000
  return [
    build([[0, 0, 0, 1]]),
    build([[0, 0, 0, 2], [0, 3, 0, 5]]),
    build([[0, 5, 0, 3], [0, 0, 0, 3]]),
    build([[-M, -M, M, M], [-M, M, M, -M]]),
    build([[-M, -M, M, M], [-M, 1 - M, M - 1, M]]),
    build([[-M, -M, M, M - 1], [0, 0, M, M]]),
    build([[0, 0, 2, 2], [3, 3, 5, 5], [2, 2, 3, 3], [1, 1, 4, 4]]),
    build(Array.from({ length: 1500 }, (_, i) => [0, 2 * i, 0, 2 * i + 1])),
    build(Array.from({ length: 1500 }, () => [-M, -M, M, M])),
    build(Array.from({ length: 1500 }, (_, i) => (i % 2 ? [i, 0, i, 1499] : [0, i, 1499, i]))),
    build(Array.from({ length: 1500 }, (_, i) => [0, 0, i - 750, 1000])),
    scatter(random, 1500, 30, 30, 5),
    scatter(random, 400, M, M, 3000),
  ]
}
