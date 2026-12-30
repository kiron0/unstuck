function order(random: Random, n: number) {
  const row = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const item = row[i]
    row[i] = row[j]
    row[j] = item
  }
  return row
}

function build(m: number, musicians: number[][], leaving: number[]) {
  return [`${musicians.length} ${m} ${leaving.length}`, ...musicians.map((one) => one.join(" ")), leaving.join(" ")].join("\n")
}

function festival(random: Random, n: number, m: number, d: number, songs: number) {
  const musicians = Array.from({ length: n }, () => [random(1, songs), random(1, m)])
  return build(m, musicians, order(random, n).slice(0, d))
}

function small(random: Random) {
  const n = random(1, 10)
  return festival(random, n, random(1, n), random(1, n), random(1, 6))
}

function large(random: Random) {
  return festival(random, 5000, 2000, 5000, 1500)
}

function edges(random: Random) {
  const n = 5000
  const chain = Array.from({ length: n }, (_, i) => [Math.floor(i / 2) + 1, Math.floor((i + 1) / 2) + 1])
  return [
    build(1, [[1, 1]], [1]),
    build(n, Array.from({ length: n }, (_, i) => [i + 1, i + 1]), Array.from({ length: n }, (_, i) => n - i)),
    build(n, Array.from({ length: n }, (_, i) => [i + 1, i + 1]), Array.from({ length: n }, (_, i) => i + 1)),
    build(n / 2 + 1, chain, order(random, n)),
    build(n / 2 + 1, chain.reverse(), Array.from({ length: n }, (_, i) => n - i)),
    festival(random, n, 70, n, 70),
    festival(random, n, 1000, 2000, 1000),
    festival(random, 14, 6, 14, 5),
  ]
}
