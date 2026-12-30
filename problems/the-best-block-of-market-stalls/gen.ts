function build(n: number, m: number, value: (i: number, j: number) => number) {
  const rows = Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => value(i, j)).join(" "))
  return [`${n} ${m}`, ...rows].join("\n")
}

function small(random: Random) {
  const most = random(0, 6)
  const least = -random(0, 8)
  const high = random(0, 4) ? most : -1
  return build(random(1, 6), random(1, 7), () => random(Math.min(least, high), high))
}

function large(random: Random) {
  return build(100, 1000, () => random(-10000, 10000))
}

function edges(random: Random) {
  return [
    build(1, 1, () => 0),
    build(1, 1, () => -7),
    build(3, 4, () => -5),
    build(4, 5, () => 0),
    build(100, 1000, () => 10000),
    build(100, 1000, () => -10000),
    build(100, 1000, (i, j) => ((i + j) % 2 ? 1 : -1)),
    build(100, 1, () => random(-9, 9)),
    build(1, 1000, () => random(-3, 3)),
    build(100, 1000, () => random(-1, 1)),
  ]
}
