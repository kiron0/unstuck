function build(n: number, m: number, minutes: (i: number, j: number) => number) {
  const lines = Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => minutes(i, j)).join(" "))
  return `${n} ${m}\n${lines.join("\n")}`
}

function small(random: Random) {
  const m = random(1, 6)
  const most = [3, 20, 1000000][random(0, 2)]
  return build(random(1, m), m, () => random(0, most))
}

function large(random: Random) {
  return build(300, 300, () => random(0, 1000000))
}

function edges(random: Random) {
  const M = 1000000
  return [
    "1 1\n0",
    "1 3\n5 2 9",
    "2 2\n0 0\n0 1000000",
    build(300, 300, () => M),
    build(300, 300, (i, j) => (i + 1) * (j + 1)),
    build(300, 300, (i, j) => (300 - i) * (300 - j) * 11),
    build(300, 300, (i, j) => (j <= i ? 0 : M)),
    build(150, 300, () => random(0, 9)),
    build(300, 300, (i, j) => Math.abs(i - j) * 3000 + random(0, 99)),
    build(12, 12, () => random(0, 30)),
    build(9, 12, (i, j) => (i + 2) * (j + 3) + random(0, 20)),
    build(12, 12, (i, j) => (i + 1) * (j + 1)),
  ]
}
