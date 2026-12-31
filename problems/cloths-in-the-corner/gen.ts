type Pair = () => number[]

function build(n: number, q: number, cloth: Pair, spot: Pair) {
  const lines = (length: number, pair: Pair) => Array.from({ length }, () => pair().join(" "))
  return [`${n} ${q}`, ...lines(n, cloth), ...lines(q, spot)].join("\n")
}

function table(random: Random, n: number, q: number, wide: number, deep: number) {
  const pair = () => [random(1, wide), random(1, deep)]
  return build(n, q, pair, pair)
}

function small(random: Random) {
  return table(random, random(1, 8), random(1, 7), random(1, 7), random(1, 7))
}

function large(random: Random) {
  return table(random, 100000, 100000, 1000000, 1000000)
}

function edges(random: Random) {
  const n = 100000
  const most = 1000000
  let step = 0
  return [
    "1 1\n1 1\n1 1",
    "1 2\n1000000 1000000\n1000000 1000000\n1 1",
    build(n, n, () => [most, most], () => [most, most]),
    build(n, n, () => [1, most], () => [2, 1]),
    build(n, n, () => [++step, n + 1 - step], () => [random(1, n), random(1, n)]),
    table(random, n, n, most, 100),
    table(random, n, n, 100, most),
    table(random, n, n, 3, 3),
    table(random, 3000, 3000, 2000, 2000),
    table(random, 3000, 3000, 20, 20),
  ]
}
