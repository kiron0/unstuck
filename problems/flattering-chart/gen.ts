function build(k: number, sales: number[]) {
  return `${sales.length} ${k}\n${sales.join(" ")}`
}

function small(random: Random) {
  const n = random(1, 11)
  const most = [3, 12, 1000000000][random(0, 2)]
  return build(random(1, n), Array.from({ length: n }, () => random(1, most)))
}

function large(random: Random) {
  return build(1000, Array.from({ length: 200000 }, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const M = 1000000000
  const list = (n: number, value: (i: number) => number) => Array.from({ length: n }, (_, i) => value(i))
  return [
    build(1, [1]),
    build(2, [1, 8]),
    build(2, [8, 1]),
    build(4, [5, 1, 1, 5]),
    build(3, [5, 5, 1, 1, 5, 5]),
    build(200000, list(200000, (i) => i + 1)),
    build(1, list(200000, (i) => M - i)),
    build(2, list(200000, (i) => (i % 2 ? M : 1))),
    build(100000, list(200000, (i) => (i < 100000 ? 1 : M))),
    build(199999, list(200000, () => 7)),
    build(20, list(150, () => random(1, 100))),
  ]
}
