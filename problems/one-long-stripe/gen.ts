function build(n: number, k: number, colour: (i: number) => number) {
  return `${n} ${k}\n${Array.from({ length: n }, (_, i) => colour(i)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 14)
  const most = random(1, Math.min(n, 4))
  return build(n, random(0, Math.min(n, 5)), () => random(1, most))
}

function large(random: Random) {
  return build(200000, 1000, () => random(1, 20))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 0\n1",
    "1 1\n1",
    "2 0\n1 2",
    build(n, 0, () => 1),
    build(n, n, (i) => i + 1),
    build(n, 0, (i) => i + 1),
    build(n, n / 2, (i) => (i % 2) + 1),
    build(n, 100, (i) => Math.floor(i / 500) + 1),
    build(n, 3, () => random(1, 2)),
    build(1200, 40, () => random(1, 6)),
    build(1200, 5, (i) => (Math.floor(i / 9) % 4) + 1),
    build(1200, 0, () => random(1, 3)),
  ]
}
