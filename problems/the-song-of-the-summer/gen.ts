function build(log: number[]) {
  return `${log.length}\n${log.join(" ")}`
}

function list(n: number, song: (i: number) => number) {
  return Array.from({ length: n }, (_, i) => song(i))
}

function small(random: Random) {
  const most = random(1, 6)
  return build(list(random(1, 14), () => random(1, most)))
}

function large(random: Random) {
  return build(list(200000, () => random(1, 100000)))
}

function edges(random: Random) {
  const n = 200000
  return [
    "1\n1000000000",
    "2\n1 2",
    build(list(n, () => 3)),
    build(list(n, (i) => i + 1)),
    build(list(n, (i) => (i < n / 2 ? i + 1 : n - i))),
    build([5, ...list(n - 2, (i) => 10 + i), 5]),
    build([5, ...list(n - 4, (i) => 10 + i), 5, 6, 6]),
    build(list(n, (i) => (i % 1000) + 1)),
    build(list(n, () => random(1, 1000000000))),
    build(list(2000, () => random(1, 700))),
    build(list(2000, () => random(1, 40))),
  ]
}
