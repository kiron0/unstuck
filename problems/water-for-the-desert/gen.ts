function build(n: number, m: number, value: (i: number, j: number) => number) {
  const rows = Array.from({ length: n }, (_, i) => Array.from({ length: m }, (_, j) => value(i, j)).join(" "))
  return [`${n} ${m}`, ...rows].join("\n")
}

function small(random: Random) {
  const most = random(0, 9)
  const least = -random(0, 9)
  return build(random(1, 6), random(1, 6), () => random(least, most))
}

function large(random: Random) {
  return build(700, 700, () => random(-1000, 900))
}

function edges(random: Random) {
  return [
    build(1, 1, () => 0),
    build(1, 1, () => -1000),
    build(1, 1, () => 1000),
    build(700, 700, () => -1000),
    build(700, 700, () => 1000),
    build(1, 700, () => random(-9, 9)),
    build(700, 1, () => random(-9, 9)),
    build(700, 700, (i, j) => (i + j > 1300 ? 1000 : -random(0, 1000))),
    build(700, 700, () => random(-3, 3)),
  ]
}
