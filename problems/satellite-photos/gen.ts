function pair(random: Random, most: number, longest = most) {
  const from = random(0, most - 1)
  return [from, Math.min(most, from + random(1, longest))]
}

function photo(random: Random, most: number, longest = most) {
  const [x1, x2] = pair(random, most, longest)
  const [y1, y2] = pair(random, most, longest)
  return `${x1} ${y1} ${x2} ${y2}`
}

function build(n: number, next: (i: number) => string) {
  return `${n}\n${Array.from({ length: n }, (_, i) => next(i)).join("\n")}`
}

function small(random: Random) {
  const most = [5, 12, 30000000][random(0, 2)]
  return build(random(1, 8), () => photo(random, most))
}

function large(random: Random) {
  return build(50000, () => photo(random, 30000000, 1000000))
}

function edges(random: Random) {
  const M = 30000000
  return [
    "1\n0 0 1 1",
    `1\n0 0 ${M} ${M}`,
    "2\n1 1 3 3\n1 1 3 3",
    "2\n0 0 2 2\n2 0 4 2",
    "3\n0 0 6 6\n2 2 3 3\n4 1 5 5",
    build(50000, () => `0 0 ${M} ${M}`),
    build(50000, (i) => `${i} ${i} ${M - i} ${M - i}`),
    build(50000, (i) => (i % 2 ? `${i * 100} 0 ${i * 100 + 50} ${M}` : `0 ${i * 100} ${M} ${i * 100 + 50}`)),
    build(50000, () => photo(random, M)),
    build(40, () => photo(random, 1000, 300)),
    build(50, () => photo(random, M)),
  ]
}
