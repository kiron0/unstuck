function build(a: number, b: number, days: number[]) {
  return `${days.length} ${a} ${b}\n${days.join(" ")}`
}

function list(length: number, day: (i: number) => number) {
  return Array.from({ length }, (_, i) => day(i))
}

function small(random: Random) {
  const n = random(1, 14)
  const a = random(1, n)
  const top = random(1, 9)
  return build(a, random(a, n), list(n, () => random(-top, top)))
}

function large(random: Random) {
  const n = 200000
  const a = random(1, 50000)
  return build(a, random(a, n), list(n, () => random(-1000000000, 1000000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build(1, 1, [-5]),
    build(1, 1, [3, 9, -2]),
    build(3, 3, [3, 9, -2]),
    build(1, 2, [1, 1, 1, 1]),
    build(2, 3, [-1, -1, -1, -1]),
    build(1, 3, [0, 0, 0]),
    build(1, n, list(n, () => top)),
    build(1, n, list(n, () => -top)),
    build(n, n, list(n, () => top)),
    build(n / 2, n / 2, list(n, (i) => (i < n / 2 ? -top : top))),
    build(1, 1000, list(n, (i) => i - n / 2)),
    build(1, 1000, list(n, (i) => n / 2 - i)),
    build(500, 700, list(n, () => random(-3, 3))),
    build(20, 90, list(2000, () => random(-100, 100))),
  ]
}
