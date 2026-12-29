function build(k: number, n: number, day: (i: number) => number) {
  return `${n} ${k}\n${Array.from({ length: n }, (_, i) => day(i)).join(" ")}`
}

function small(random: Random) {
  const low = random(-6, 1)
  const high = random(2, 8)
  return build(random(1, 20), random(1, 12), () => random(low, high))
}

function large(random: Random) {
  return build(60000000, 200000, () => random(-1000000, 1000000))
}

function edges(random: Random) {
  const n = 200000
  const M = 1000000
  return [
    "1 1\n1",
    "1 1\n0",
    "2 1000000\n1000000 1000000",
    "3 5\n-5 -5 -5",
    build(1000000000, n, () => M),
    build(1000000000, n, () => 1),
    build(100000, n, () => 1),
    build(5, n, (i) => (i % 2 ? -M : M)),
    build(1000000000, n, (i) => (i < n - 1000 ? 1 : M)),
    build(900, 2000, (i) => (i % 40 === 39 ? 60 : random(-3, 3))),
    build(300, 2000, () => random(-20, 20)),
    build(3000, 2000, () => random(-9, 11)),
  ]
}
