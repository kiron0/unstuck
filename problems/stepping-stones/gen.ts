function build(n: number, reach: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => reach(i)).join(" ")}`
}

function small(random: Random) {
  const most = random(1, 5)
  const least = random(0, 1)
  return build(random(1, 12), () => random(least, most))
}

function large(random: Random) {
  return build(200000, () => random(1, 12))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1\n0",
    "2\n0 5",
    "2\n1 0",
    build(n, () => 1),
    build(n, () => n),
    build(n, (i) => n - i - 1),
    build(n, (i) => Math.max(0, n - i - 2)),
    build(n, (i) => (i === n / 2 ? 0 : 1)),
    build(n, (i) => (i % 10 ? 0 : 10)),
    build(2500, () => random(1, 6)),
    build(2500, () => random(0, 40)),
    build(2500, (i) => (i % 7 ? random(0, 2) : 9)),
  ]
}
