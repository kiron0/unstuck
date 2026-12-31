function build(concerts: number[][]) {
  return [concerts.length, ...concerts.map((concert) => concert.join(" "))].join("\n")
}

function list(n: number, concert: (i: number) => number[]) {
  return Array.from({ length: n }, (_, i) => concert(i))
}

function window(random: Random, days: number, length: number) {
  const first = random(1, days)
  return [first, Math.min(1000000000, first + random(0, length))]
}

function small(random: Random) {
  const n = random(1, 9)
  const days = random(1, 14)
  const length = random(0, 6)
  return build(list(n, () => window(random, days, length)))
}

function large(random: Random) {
  return build(list(200000, () => window(random, 190000, 400)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    `1\n${top} ${top}`,
    "3\n1 1\n1 1\n1 1",
    build(list(n, () => [1, top])),
    build(list(n, () => [7, 7])),
    build(list(n, (i) => [n - i, n - i])),
    build(list(n, (i) => [i + 1, n])),
    build(list(n, (i) => [1, i + 1])),
    build(list(n, (i) => [1, (i >> 1) + 1])),
    build(list(n, () => window(random, top, 0))),
    build(list(n, () => window(random, top, 100000))),
    build(list(300, () => window(random, 250, 12))),
    build(list(300, () => window(random, 120, 300))),
  ]
}
