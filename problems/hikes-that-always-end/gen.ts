type Trail = (i: number) => number[]

function park(random: Random, n: number, m: number, trail: Trail, mix = true) {
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 1 && mix; i--) {
    const j = random(1, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const trails = Array.from({ length: m }, (_, i) => trail(i).map((hut) => names[hut]))
  return [[n, m], ...trails].map((row) => row.join(" ")).join("\n")
}

function mostly(random: Random, n: number, back: number) {
  return () => {
    const pair = [random(1, n), random(1, n)].sort((a, b) => a - b)
    return random(1, 100) <= back ? pair.reverse() : pair
  }
}

function small(random: Random) {
  const n = random(1, 12)
  return park(random, n, random(1, 14), mostly(random, n, random(0, 30)))
}

function large(random: Random) {
  const n = 200000
  return park(random, n, 300000, (i) => {
    const from = random(1, n - 1)
    return i % 20000 ? [from, random(from + 1, n)] : [from + 1, random(1, from)]
  })
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1\n1 1",
    "2 1\n2 1",
    park(random, n, n - 1, (i) => [i + 1, i + 2], false),
    park(random, n, n, (i) => [i + 1, ((i + 1) % n) + 1]),
    park(random, n, n - 1, (i) => [1, i + 2]),
    park(random, n, n - 1, (i) => [i + 2, 1]),
    park(random, n, n - 1, (i) => [i + 1, i + 1]),
    park(random, n, 300000, () => {
      const from = random(1, n - 1)
      return [from, random(from + 1, Math.min(n, from + 3))]
    }),
    park(random, 600, 700, mostly(random, 600, 2)),
    park(random, 600, 500, mostly(random, 600, 20)),
  ]
}
