function build(n: number, p: number, k: number, points: (i: number, job: number) => number) {
  const lines = Array.from({ length: n }, (_, i) => Array.from({ length: p + 1 }, (_, job) => points(i, job)).join(" "))
  return `${n} ${p} ${k}\n${lines.join("\n")}`
}

function small(random: Random) {
  const p = random(1, 3)
  const n = random(p, 8)
  const top = random(1, 30)
  return build(n, p, random(0, n - p), () => random(0, top))
}

function large(random: Random) {
  const n = 20000
  return build(n, 5, random(0, n - 5), () => random(0, 1000000))
}

function edges(random: Random) {
  const n = 20000
  const top = 1000000
  return [
    build(1, 1, 0, () => 7),
    build(2, 1, 1, (i) => [9, 1][i]),
    build(3, 1, 1, (i, job) => [[10, 20], [5, 1], [1, 1]][i][job]),
    build(5, 5, 0, (i, job) => (i + job) % 5),
    build(6, 2, 4, (i, job) => (i * 7 + job * 3) % 11),
    build(4, 2, 1, () => 5),
    build(n, 5, n - 5, () => top),
    build(n, 5, 0, (i) => i),
    build(n, 5, 10, (i, job) => (job === 0 ? n - i : i < 5 ? top : 0)),
    build(n, 5, 10000, (i, job) => (job === 0 ? i : (i * (job + 3)) % 1000)),
    build(n, 1, 1, () => random(0, 3)),
    build(150, 2, 50, () => random(0, 1000)),
  ]
}
