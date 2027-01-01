function build(wanted: number, days: number[]) {
  return `${days.length} ${wanted}\n${days.join(" ")}`
}

function list(length: number, item: (i: number) => number) {
  return Array.from({ length }, (_, i) => item(i))
}

function small(random: Random) {
  const top = random(1, 5)
  return build(random(-top, top * 2), list(random(1, 14), () => random(-top, top)))
}

function large(random: Random) {
  return build(random(-5000, 5000), list(200000, () => random(-1000000, 1000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000
  return [
    build(0, [0]),
    build(0, [5]),
    build(3, [1, 2, 1, 2]),
    build(0, [1, -1, 1, -1]),
    build(-2, [-1, -1, 3, -5]),
    build(0, list(n, () => 0)),
    build(top, list(n, () => top)),
    build(1000 * top, list(n, () => top)),
    build(-1000 * top, list(n, () => -top)),
    build(0, list(n, (i) => (i % 2 ? top : -top))),
    build(7, list(n, () => random(-3, 4))),
    build(5, list(1500, () => random(-9, 9))),
  ]
}
