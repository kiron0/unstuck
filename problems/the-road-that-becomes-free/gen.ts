function town(random: Random, n: number, m: number, k: number, most: number, parent = (i: number) => random(1, i - 1)) {
  const roads = new Map<string, number[]>()
  const names = Array.from({ length: n + 1 }, (_, i) => i)
  for (let i = n; i > 1; i--) {
    const j = random(1, i)
    ;[names[i], names[j]] = [names[j], names[i]]
  }
  const add = (a: number, b: number) => {
    const key = `${Math.min(a, b)} ${Math.max(a, b)}`
    if (a === b || roads.has(key)) return
    const [u, v] = random(0, 1) ? [a, b] : [b, a]
    roads.set(key, [names[u], names[v], random(Math.ceil(most / 100), most)])
  }
  for (let i = 2; i <= n; i++) add(i, parent(i))
  const limit = Math.min(m, (n * (n - 1)) / 2)
  while (roads.size < limit) add(random(1, n), random(1, n))
  const trips = Array.from({ length: k }, () => [random(1, n), random(1, n)])
  return [[n, roads.size, k], ...roads.values(), ...trips].map((row) => row.join(" ")).join("\n")
}

function small(random: Random) {
  const n = random(2, 7)
  return town(random, n, random(n - 1, 2 * n), random(1, 5), [3, 20, 1000000][random(0, 2)])
}

function large(random: Random) {
  return town(random, 500, 1000, 1000, 1000000)
}

function edges(random: Random) {
  const top = 1000000
  return [
    "2 1 1\n1 2 1000000\n2 1",
    "2 1 1\n2 1 5\n2 2",
    town(random, 500, 499, 1000, top, (i) => i - 1),
    town(random, 500, 499, 1000, top, () => 1),
    town(random, 500, 1000, 1000, top, (i) => i - 1),
    town(random, 45, 990, 1000, top),
    town(random, 500, 1000, 1000, 1),
    town(random, 500, 1000, 1, top),
    town(random, 25, 60, 1000, top),
    town(random, 25, 24, 40, top, (i) => i - 1),
    town(random, 25, 50, 30, 5),
  ]
}
