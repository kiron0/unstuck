function build(n: number, batteries: number[]) {
  return `${n} ${batteries.length}\n${batteries.join(" ")}`
}

function list(length: number, value: (i: number) => number) {
  return Array.from({ length }, (_, i) => value(i))
}

function small(random: Random) {
  const m = random(1, 12)
  const top = random(1, 30)
  return build(random(1, m), list(m, () => (random(1, 5) === 1 ? random(1, 100) : random(1, top))))
}

function large(random: Random) {
  const m = 100000
  return build(random(1, random(0, 1) ? 20 : m), list(m, () => random(1, 1000000000)))
}

function edges(random: Random) {
  const m = 100000
  const top = 1000000000
  return [
    build(1, [1]),
    build(1, [5, 6, 7]),
    build(2, [10, 1]),
    build(2, [3, 3, 3]),
    build(3, [100, 2, 2, 2, 2]),
    build(4, [9, 9, 1, 1, 1, 1]),
    build(3, [3, 3, 1]),
    build(1, list(m, () => top)),
    build(m, list(m, () => top)),
    build(m, list(m, (i) => (i === 500 ? 1 : top))),
    build(m / 2, list(m, (i) => (i % 2 ? top : 1))),
    build(7, list(m, (i) => (i < 6 ? top : random(1, 1000)))),
    build(m - 1, list(m, () => random(top / 2, top))),
    build(20, list(60, () => random(1, 90))),
  ]
}
