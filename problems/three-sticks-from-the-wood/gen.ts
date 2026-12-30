function build(n: number, length: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => length(i)).join(" ")}`
}

function small(random: Random) {
  const most = random(1, 15)
  return build(random(1, 9), () => random(1, most))
}

function large(random: Random) {
  return build(4000, () => random(1, 1000000000))
}

function edges(random: Random) {
  const n = 4000
  return [
    "1\n5",
    "2\n5 5",
    "3\n1 1 2",
    "3\n1000000000 1000000000 1000000000",
    "44\n" + Array.from({ length: 44 }, (_, i) => Math.round(((1 + Math.sqrt(5)) / 2) ** (i + 1) / Math.sqrt(5))).filter((stick) => stick <= 1000000000).join(" "),
    build(n, () => 1),
    build(n, (i) => i + 1),
    build(n, (i) => (i % 2 ? 1000000000 : 1)),
    build(n, (i) => (i < n / 2 ? 500000000 : 1000000000)),
    build(n, (i) => 2 ** (i % 30)),
    build(500, () => random(1, 1000000000)),
    build(500, () => random(1, 30)),
    build(499, (i) => 499 - i),
  ]
}
