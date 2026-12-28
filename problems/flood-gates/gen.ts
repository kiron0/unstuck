function build(n: number, canals: number[][]) {
  return `${n} ${canals.length}\n${canals.map((canal) => canal.join(" ")).join("\n")}`
}

function scatter(random: Random, n: number, m: number, most: number, reach = n) {
  return build(
    n,
    Array.from({ length: m }, () => {
      while (true) {
        const from = random(1, n)
        const to = from + random(-reach, reach)
        if (to !== from && to >= 1 && to <= n) return [from, to, random(1, most)]
      }
    }),
  )
}

function small(random: Random) {
  const n = random(2, 8)
  return scatter(random, n, random(1, 3 * n), [1, 3, 1000000][random(0, 2)])
}

function large(random: Random) {
  return scatter(random, 200, 2000, 1000000, 12)
}

function edges(random: Random) {
  const M = 1000000
  const layer = (row: number, column: number) => 2 + row * 11 + column
  const layers = Array.from({ length: 18 * 100 }, (_, i) => [layer(Math.floor(i / 100), random(0, 10)), layer(Math.floor(i / 100) + (i < 1700 ? 1 : 0), random(0, 10)), random(1, M)]).filter(([from, to]) => from < to)
  return [
    "2 1\n1 2 1",
    "2 1\n2 1 5",
    "2 3\n1 2 4\n1 2 4\n2 1 9",
    "4 5\n1 2 1000000\n1 3 1000000\n2 3 1\n2 4 1000000\n3 4 1000000",
    build(2, Array.from({ length: 2000 }, () => [1, 2, M])),
    build(200, Array.from({ length: 199 }, (_, i) => [i + 1, i + 2, i === 150 ? 3 : M])),
    build(200, Array.from({ length: 396 }, (_, i) => (i % 2 ? [2 + (i >> 1), 200, random(1, M)] : [1, 2 + (i >> 1), random(1, M)]))),
    build(200, [...Array.from({ length: 11 }, (_, i) => [1, 2 + i, M]), ...layers, ...Array.from({ length: 11 }, (_, i) => [189 + i, 200, M])]),
    scatter(random, 200, 2000, M),
    scatter(random, 60, 2000, M),
    scatter(random, 14, 100, 50),
    scatter(random, 200, 2000, 1, 5),
  ]
}
