function build(x: number, weights: number[]) {
  return `${weights.length} ${x}\n${weights.join(" ")}`
}

function small(random: Random) {
  const most = [6, 40, 1000000000][random(0, 2)]
  return build(random(1, 3 * most), Array.from({ length: random(3, 9) }, () => random(1, most)))
}

function large(random: Random) {
  return build(1500000000, Array.from({ length: 3000 }, () => 2 * random(1, 500000000)))
}

function edges(random: Random) {
  const M = 1000000000
  const list = (n: number, weight: (i: number) => number) => Array.from({ length: n }, (_, i) => weight(i))
  return [
    "3 1\n1 1 1",
    `3 ${3 * M}\n${M} ${M} ${M}`,
    `3 1\n${M} ${M} ${M}`,
    "4 10\n2 3 4 6",
    "5 100\n1 2 3 4 50",
    build(3 * M, list(3000, (i) => i + 1)),
    build(1, list(3000, (i) => M - i)),
    build(M, list(3000, () => 5)),
    build(5999, list(3000, (i) => 2 * i + 2)),
    build(20000, list(3000, (i) => 4 * i + 1)),
    build(random(1, 3 * M), list(150, () => random(1, M))),
  ]
}
