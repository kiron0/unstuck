const LIMIT = 1000003

function build(weights: number[][], shown: number[]) {
  return [[weights.length, weights[0].length], ...weights.map((row, i) => [...row, shown[i]])]
    .map((line) => line.join(" "))
    .join("\n")
}

function table(n: number, m: number, value: (row: number, column: number) => number) {
  return Array.from({ length: n }, (_, row) => Array.from({ length: m }, (_, column) => value(row, column)))
}

function fitting(random: Random, weights: number[][]) {
  const secret = weights[0].map(() => random(0, LIMIT - 1))
  return build(
    weights,
    weights.map((row) => row.reduce((sum, weight, i) => (sum + weight * secret[i]) % LIMIT, 0)),
  )
}

function mixed(random: Random, n: number, m: number, rank: number) {
  const base = table(rank, m, () => random(0, LIMIT - 1))
  return table(n, rank, () => random(0, LIMIT - 1)).map((times) =>
    Array.from({ length: m }, (_, column) =>
      times.reduce((sum, factor, i) => (sum + factor * base[i][column]) % LIMIT, 0),
    ),
  )
}

function small(random: Random) {
  const n = random(1, 4)
  const m = random(1, 4)
  const top = random(1, 3)
  const weights = table(n, m, () => (random(0, 5) ? random(0, top) : LIMIT - 1))
  if (random(0, 2)) return fitting(random, weights)
  return build(weights, weights.map(() => random(0, 3)))
}

function large(random: Random) {
  return fitting(random, table(200, 200, () => random(0, LIMIT - 1)))
}

function edges(random: Random) {
  const zeros = table(3, 2, () => 0)
  const most = table(200, 200, () => LIMIT - 1)
  return [
    "1 1\n0 0",
    "1 1\n0 5",
    "1 1\n2 1",
    "1 1\n1000002 1000002",
    build(zeros, [0, 0, 0]),
    build(zeros, [0, 0, 1]),
    build([[0, 1], [1, 0]], [3, 4]),
    build([[500002, 1], [1, 2]], [1, 2]),
    fitting(random, most),
    fitting(random, table(200, 200, (row, column) => Number(row + column === 199))),
    fitting(random, mixed(random, 200, 200, 120)),
    build(mixed(random, 200, 200, 199), Array.from({ length: 200 }, () => random(0, LIMIT - 1))),
    fitting(random, table(200, 50, () => random(0, LIMIT - 1))),
    fitting(random, table(50, 200, (_, column) => (column < 60 ? 0 : random(0, LIMIT - 1)))),
    fitting(random, table(1, 200, () => random(1, 9))),
  ]
}
