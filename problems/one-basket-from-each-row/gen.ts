function build(n: number, m: number, cost: number, worth: (i: number, j: number) => number) {
  const rows = Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => worth(i, j)).join(" "))
  return [`${n} ${m} ${cost}`, ...rows].join("\n")
}

function small(random: Random) {
  const most = [5, 30, 1000][random(0, 2)]
  return build(random(1, 6), random(1, 7), random(0, Math.ceil(most / 3)), () => random(0, most))
}

function large(random: Random) {
  return build(400, 500, random(0, 1000000), () => random(0, 1000000000))
}

function edges(random: Random) {
  const top = 1000000000
  const most = 1000000
  return [
    "1 1 0\n0",
    "1 3 5\n4 9 2",
    "3 1 7\n1\n2\n3",
    "2 2 0\n5 0\n0 5",
    build(200000, 1, most, () => top),
    build(1, 200000, most, () => random(0, top)),
    build(2, 100000, 3000, () => random(0, top)),
    build(100000, 2, most, () => random(0, 3 * most)),
    build(2, 100000, 1, (i, j) => (i === 0 ? (j === 0 ? top : 0) : j === 99999 ? top : 0)),
    build(2, 100000, 1, (i, j) => (i === 1 ? (j === 0 ? top : 0) : j === 99999 ? top : 0)),
    build(447, 447, most, (i, j) => (i === j ? 2 * most : 0)),
    build(447, 447, 0, () => random(0, top)),
    build(50, 40, 20, () => random(0, 300)),
    build(50, 40, 300000, () => random(0, 5000000)),
  ]
}
