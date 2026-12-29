function build(n: number, red: (i: number) => boolean) {
  return Array.from({ length: n }, (_, i) => (red(i) ? "R" : "B")).join("")
}

function small(random: Random) {
  const share = random(3, 7)
  return build(random(1, 10), () => random(0, 9) < share)
}

function large(random: Random) {
  return build(200000, () => random(0, 1) === 0)
}

function edges(random: Random) {
  const n = 200000
  return [
    "R",
    "B",
    "BR",
    "BBBB",
    "RBBRB",
    build(n, () => true),
    build(n, (i) => i < n / 2),
    build(n, (i) => i >= n / 2),
    build(n, (i) => i % 2 === 1),
    build(n, (i) => i % 3 === 0),
    build(n, (i) => i > 0),
    build(700, () => random(0, 1) === 0),
    build(701, () => random(0, 99) < 49),
  ]
}
