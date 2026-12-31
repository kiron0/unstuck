function build(n: number, trails: number[][]) {
  return [`${n} ${trails.length}`, ...trails.map((trail) => trail.join(" "))].join("\n")
}

function walks(random: Random, n: number, m: number, rangers: number, loose: number) {
  const trails = Array.from({ length: m }, () => {
    const a = random(1, n - 1)
    return [a, random(a + 1, Math.min(n, a + 1 + Math.floor(n / 4))), 0]
  })
  const from: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let a = 1; a < n; a++) trails[a - 1] = [a, a + 1, 0]
  trails.forEach(([a], i) => from[a].push(i))
  for (let i = 0; i < rangers; i++) {
    for (let place = 1; place < n; ) {
      const trail = trails[from[place][random(0, from[place].length - 1)]]
      trail[2]++
      place = trail[1]
    }
  }
  return build(n, trails.map(([a, b, used]) => {
    const middle = Math.min(1000, used)
    return [a, b, random(Math.floor((middle * (100 - loose)) / 100), middle), random(middle, Math.min(1000, middle + loose))]
  }))
}

function small(random: Random) {
  const n = random(2, 5)
  return build(n, Array.from({ length: random(1, 6) }, () => {
    const a = random(1, n - 1)
    const least = random(0, 2)
    return [a, random(a + 1, n), least, least + random(0, 3)]
  }))
}

function large(random: Random) {
  return walks(random, 100, 1000, 3000, 60)
}

function edges(random: Random) {
  const chain = Array.from({ length: 99 }, (_, i) => [i + 1, i + 2, i % 5, 1000])
  const shared = Array.from({ length: 1000 }, () => [1, 2, 1000, 1000])
  return [
    "2 1\n1 2 0 0",
    "2 1\n1 2 1000 1000",
    build(100, chain),
    build(2, shared),
    build(100, [...chain, ...chain.map(([a]) => [a, 100, a % 2, 1000])]),
    build(100, Array.from({ length: 1000 }, (_, i) => {
      const a = (i % 98) + 1
      return [a, Math.min(100, a + 1 + (i % 7)), 1, 1000]
    })),
    walks(random, 100, 1000, 20000, 100),
    walks(random, 100, 300, 500, 0),
    walks(random, 5, 7, 4, 50),
  ]
}
