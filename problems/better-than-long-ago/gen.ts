function build(n: number, value: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => value(i)).join(" ")}`
}

function small(random: Random) {
  const n = random(1, 14)
  const most = [3, 12, 1000][random(0, 2)]
  const slope = random(0, 1) * random(1, 4)
  return build(n, (i) => random(0, most) + (n - i) * slope)
}

function large(random: Random) {
  return build(300000, (i) => (300000 - i) * 3000 + random(0, 90000000))
}

function edges(random: Random) {
  const n = 300000
  return [
    "1\n7",
    "2\n0 1000000000",
    "2\n1 0",
    build(n, (i) => n - i),
    build(n, (i) => i),
    build(n, () => 1000000000),
    build(n, (i) => (i === n - 1 ? 2 : n - i + 1)),
    build(n, () => random(0, 1000000000)),
    build(n, (i) => (n - i) * 3 + random(0, 9)),
    build(5000, (i) => (5000 - i) * 10 + random(0, 3000)),
    build(5000, (i) => (5000 - i) * 7 + random(0, 14)),
  ]
}
