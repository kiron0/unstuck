function build(k: number, pockets: number[]) {
  return `${pockets.length} ${k}\n${pockets.join(" ")}`
}

function list(n: number, limit: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => limit(i))
}

function small(random: Random) {
  const n = random(1, 14)
  const most = [2, 5, 30][random(0, 2)]
  const pockets = list(n, () => random(0, most))
  const room = pockets.reduce((sum, limit) => sum + limit, 0)
  return build(random(1, 8) === 1 ? room + 1 : random(0, room), pockets)
}

function large(random: Random) {
  return build(100000, list(100, () => random(0, 100000)))
}

function edges(random: Random) {
  const top = 100000
  return [
    "1 0\n0",
    "1 1\n0",
    "1 100000\n100000",
    "1 100000\n99999",
    build(top, list(100, () => top)),
    build(top, list(100, () => 1000)),
    build(top - 1, list(100, () => 1000)),
    build(top, list(100, () => 999)),
    build(50, list(100, () => 1)),
    build(50000, list(100, () => 1000)),
    build(0, list(100, () => top)),
    build(top, [...list(99, () => 0), top]),
    build(400, list(100, () => random(0, 20))),
  ]
}
