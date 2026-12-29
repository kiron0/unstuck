function build(limit: number, weights: number[]) {
  return `${weights.length} ${limit}\n${weights.join(" ")}`
}

function list(length: number, weight: (i: number) => number) {
  return Array.from({ length }, (_, i) => weight(i))
}

function small(random: Random) {
  const limit = random(3, [12, 30, 1000000000][random(0, 2)])
  const most = random(0, 1) ? limit : Math.ceil(limit / 2)
  return build(limit, list(random(1, 7), () => random(1, most)))
}

function large(random: Random) {
  return build(1000000000, list(18, () => random(100000000, 700000000)))
}

function edges(random: Random) {
  const M = 1000000000
  return [
    "1 1\n1",
    `1 ${M}\n${M}`,
    "4 10\n6 4 5 5",
    "3 10\n5 6 7",
    build(M, list(18, () => M)),
    build(M, list(18, () => 1)),
    build(1, list(18, () => 1)),
    build(M, list(18, (i) => (i % 2 ? 400000001 : 600000000))),
    build(M, list(18, () => 333333334)),
    build(100, list(18, () => random(20, 60))),
    build(50, list(9, () => random(5, 35))),
    build(50, list(9, () => random(1, 50))),
  ]
}
