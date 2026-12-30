function build(n: number, weight: (i: number) => number) {
  return `${n}\n${Array.from({ length: n }, (_, i) => weight(i)).join(" ")}`
}

function small(random: Random) {
  const most = random(1, 60)
  return build(random(1, 9), () => random(1, most))
}

function large(random: Random) {
  return build(2000, () => random(400, 500))
}

function edges(random: Random) {
  return [
    "1\n1",
    "1\n500",
    "2\n500 500",
    build(2000, () => 500),
    build(1999, () => 500),
    build(2000, () => 1),
    build(2000, (i) => (i ? 500 : 499)),
    build(2000, (i) => (i % 2 ? 500 : 498)),
    build(3, (i) => [500, 1, 2][i]),
    build(12, (i) => Math.min(500, 2 ** i)),
    build(300, () => random(1, 500)),
    build(400, () => 7 * random(1, 71)),
    build(25, () => random(300, 500)),
  ]
}
