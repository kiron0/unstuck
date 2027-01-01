function build(random: Random, n: number, k: number, mixed = true) {
  const train = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const j = random(0, i)
    ;[train[i], train[j]] = [train[j], train[i]]
  }
  const next = new Array<number>(n).fill(0)
  train.forEach((wagon, i) => (next[wagon - 1] = train[i + 1] ?? 0))
  return `${n} ${train[0]} ${k}\n${next.join(" ")}`
}

function small(random: Random) {
  return build(random, random(1, 8), random(0, [3, 10, 60][random(0, 2)]))
}

function large(random: Random) {
  return build(random, 200000, random(1, 999999) * 1000000000 + random(0, 999999999))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000000000
  return [
    "1 1 0\n0",
    "1 1 1000000000000000\n0",
    "2 2 1\n0 1",
    "2 2 2\n0 1",
    "3 1 4\n2 3 0",
    build(random, n, 0),
    build(random, n, 1),
    build(random, n, n - 1),
    build(random, n, n),
    build(random, n, n + 1),
    build(random, n, top),
    build(random, n - 1, top),
    build(random, n, top - 1, false),
    build(random, 1200, 1500),
  ]
}
