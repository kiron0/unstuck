function build(n: number, k: number, height: (i: number) => number) {
  return `${n} ${k}\n${Array.from({ length: n }, (_, i) => height(i)).join(" ")}`
}

function small(random: Random) {
  const most = [3, 9, 30][random(0, 2)]
  return build(random(1, 14), random(0, Math.min(most, 5)), () => random(0, most))
}

function large(random: Random) {
  return build(200000, random(1, 5000), () => random(0, 100000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 0\n5",
    "2 1000000000\n1000000000 0",
    "2 0\n0 0",
    build(n, 0, () => top),
    build(n, 1, () => 7),
    build(n, top, (i) => (i % 2) * top),
    build(n, 0, (i) => i),
    build(n, 1, (i) => i),
    build(n, 100000, (i) => n - i),
    build(n, 0, () => random(0, 500)),
    build(n, 3, () => random(top - 40, top)),
    build(3000, 7, () => random(0, 50)),
    build(3000, 0, () => random(0, 50)),
  ]
}
