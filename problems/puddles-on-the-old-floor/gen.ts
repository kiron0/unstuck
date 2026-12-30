function build(n: number, m: number, height: (i: number, j: number) => number) {
  return `${n} ${m}\n${Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => height(i, j)).join(" ")).join("\n")}`
}

function small(random: Random) {
  const most = random(1, 9)
  return build(random(1, 6), random(1, 6), () => random(0, most))
}

function large(random: Random) {
  return build(300, 300, () => random(0, 1000000))
}

function edges(random: Random) {
  const rim = (i: number, j: number, n: number, m: number) => Math.min(i, j, n - 1 - i, m - 1 - j)
  return [
    "1 1\n5",
    "2 2\n0 1\n1 0",
    "3 3\n1000000 1000000 1000000\n1000000 0 1000000\n1000000 1000000 1000000",
    build(1, 300, () => random(0, 1000000)),
    build(300, 2, () => random(0, 1000000)),
    build(300, 300, () => 7),
    build(300, 300, (i, j) => (rim(i, j, 300, 300) ? 0 : 1000000)),
    build(300, 300, (i, j) => rim(i, j, 300, 300)),
    build(300, 300, (i, j) => (rim(i, j, 300, 300) % 2 ? 0 : 1000000 - rim(i, j, 300, 300))),
    build(300, 300, (i, j) => (i % 2 && j < 299 && j > 0 ? 1 : (i % 4 ? j === 298 : j === 1) && i > 0 && i < 299 ? 1 : 900000)),
    build(30, 30, () => random(0, 1000000)),
    build(31, 32, (i, j) => (rim(i, j, 31, 32) ? random(0, 20) : 15 + random(0, 9))),
    build(25, 40, (i, j) => 50 + Math.round(40 * Math.sin(i / 3) * Math.cos(j / 4))),
  ]
}
