function build(n: number, moves: number[][]) {
  return [`${n} ${moves.length}`, ...moves.map((move) => move.join(" "))].join("\n")
}

function parts(random: Random, n: number, m: number) {
  return Array.from({ length: m }, () => {
    const one = random(1, n)
    const other = random(1, n)
    return [Math.min(one, other), Math.max(one, other)]
  })
}

function small(random: Random) {
  const n = random(1, 12)
  return build(n, parts(random, n, random(1, 12)))
}

function large(random: Random) {
  return build(100000, parts(random, 100000, 100000))
}

function edges(random: Random) {
  const n = 100000
  return [
    build(1, [[1, 1]]),
    build(n, Array.from({ length: n - 1 }, () => [1, n])),
    build(n, Array.from({ length: n }, (_, i) => [1 + (i >> 1), n - (i >> 1)])),
    build(n, Array.from({ length: n }, (_, i) => [i % 2 ? 2 : 1, n])),
    build(1000, parts(random, 1000, 1000)),
    build(1000, Array.from({ length: 1000 }, (_, i) => [1, i + 1])),
  ]
}
