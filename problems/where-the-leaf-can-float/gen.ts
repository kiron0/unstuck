function build(random: Random, n: number, streams: number[][], mixed = true) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const j = random(0, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const lines = streams.map(([a, b]) => `${names[a]} ${names[b]}`)
  return [`${n} ${lines.length}`, ...lines].join("\n")
}

function list(length: number, stream: (i: number) => number[]) {
  return Array.from({ length }, (_, i) => stream(i))
}

function down(random: Random, n: number, reach = n) {
  const a = random(0, n - 2)
  return [a, random(a + 1, Math.min(n - 1, a + reach))]
}

function small(random: Random) {
  const n = random(1, 9)
  const m = n === 1 ? 0 : random(0, [n, 2 * n, 3 * n][random(0, 2)])
  return build(random, n, list(m, () => down(random, n)))
}

function large(random: Random) {
  const n = 20000
  return build(random, n, list(100000, () => down(random, n)))
}

function edges(random: Random) {
  const n = 20000
  const m = 100000
  return [
    "1 0",
    "2 1\n2 1",
    "2 3\n1 2\n1 2\n1 2",
    "4 4\n1 2\n1 3\n2 4\n3 4",
    build(random, n, []),
    build(random, n, list(n - 1, (i) => [i, i + 1])),
    build(random, n, list(m, (i) => [i % (n - 5), (i % (n - 5)) + 1 + Math.floor(i / (n - 5))].map((place) => Math.min(place, n - 1))).filter(([a, b]) => a < b)),
    build(random, n, list(n - 1, (i) => [0, i + 1])),
    build(random, n, list(n - 1, (i) => [i, n - 1])),
    build(random, n, list(m, () => [random(0, n / 2 - 1), random(n / 2, n - 1)])),
    build(random, n, list(m, () => down(random, n, 30)), false),
    build(random, n - 1, list(n - 2, (i) => [i >> 1, i + 1])),
    build(random, 33, list(200, () => down(random, 33))),
    build(random, 900, list(3000, () => down(random, 900, 60))),
  ]
}
