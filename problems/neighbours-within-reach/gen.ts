type Pick = (i: number) => number

function village(random: Random, n: number, k: number, longest: number, parent: Pick) {
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 1; i--) {
    const j = random(1, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const paths: number[][] = []
  for (let i = 2; i <= n; i++) {
    const ends = random(0, 1) ? [i, parent(i)] : [parent(i), i]
    paths.push([...ends.map((house) => names[house]), random(Math.ceil(longest / 50), longest)])
  }
  return [[n, k], ...paths].map((row) => row.join(" ")).join("\n")
}

function small(random: Random) {
  const n = random(2, 10)
  const back = random(1, 9)
  const longest = random(1, 9)
  return village(random, n, random(1, 3 * longest), longest, (i) => random(Math.max(1, i - back), i - 1))
}

function large(random: Random) {
  return village(random, 50000, 3000000, 100000, (i) => random(Math.max(1, i - 60), i - 1))
}

function edges(random: Random) {
  const n = 50000
  const line = (i: number) => i - 1
  return [
    "2 1\n1 2 1",
    "2 1\n2 1 100000",
    village(random, n, 1000000000, 100000, line),
    village(random, n, 1000000000, 1, line),
    village(random, n, 25000, 1, line),
    village(random, n, 100000, 100000, () => 1),
    village(random, n, 1000000, 100000, (i) => i >> 1),
    village(random, n, 400000, 100000, (i) => random(1, i - 1)),
    village(random, n, 12000, 1, (i) => (i <= n / 2 ? i - 1 : n / 2)),
    village(random, 2500, 800, 50, (i) => random(Math.max(1, i - 40), i - 1)),
    village(random, 2500, 9000, 50, line),
  ]
}
