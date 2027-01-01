function build(days: number[]) {
  return `${days.length}\n${days.join(" ")}`
}

function list(length: number, points: (i: number) => number) {
  return Array.from({ length }, (_, i) => points(i))
}

function small(random: Random) {
  const top = random(1, 12)
  return build(list(random(1, 12), () => random(-top, random(0, top))))
}

function large(random: Random) {
  return build(list(200000, () => random(-1000000, 1000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000
  return [
    build([-3]),
    build([0]),
    build([-5, -2, -8]),
    build([5, -100, 5]),
    build([5, -100, -100, 5]),
    build([-1, 4, -1]),
    build(list(n, () => top)),
    build(list(n, () => -top)),
    build(list(n, (i) => (i === n / 2 ? -top : top))),
    build(list(n, (i) => (i % 1000 === 999 ? -top : 1000))),
    build(list(n, (i) => (i % 2 ? top : -top))),
    build(list(1400, () => random(-50, 48))),
  ]
}
