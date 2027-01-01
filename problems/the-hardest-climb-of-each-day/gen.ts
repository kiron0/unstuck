function build(n: number, d: number, climb: (i: number) => number) {
  return `${n} ${d}\n${Array.from({ length: n }, (_, i) => climb(i)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 10)
  const most = [3, 12, 1000][random(0, 2)]
  return build(n, random(1, Math.min(n + 1, 6)), () => random(0, most))
}

function large(random: Random) {
  return build(20000, 50, () => random(0, 1000000000))
}

function edges(random: Random) {
  const n = 20000
  const top = 1000000000
  return [
    "1 1\n0",
    "1 2\n5",
    "2 2\n1000000000 1000000000",
    build(50, 50, () => top),
    build(49, 50, () => top),
    build(51, 50, (i) => i),
    build(n, 1, () => random(0, top)),
    build(n, 50, () => top),
    build(n, 50, () => 0),
    build(n, 50, (i) => i),
    build(n, 50, (i) => n - i),
    build(n, 50, (i) => (i % 2 ? top - i : i)),
    build(n, 50, (i) => Math.abs(n / 2 - i)),
    build(n, 50, () => random(0, 100)),
    build(14, 4, () => random(0, 50)),
    build(14, 7, () => random(0, 50)),
  ]
}
