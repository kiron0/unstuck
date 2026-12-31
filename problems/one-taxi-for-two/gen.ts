function region(random: Random, n: number, m: number, highest: number, back: number) {
  const names = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  const roads = Array.from({ length: m }, (_, i) => {
    const a = i + 1 < n ? i + 1 : random(1, n - 1)
    return [names[a], names[random(Math.max(0, a - back), a - 1)], random(1, highest)].join(" ")
  })
  return [`${n} ${m}`, [random(1, n), random(1, n), random(1, n)].join(" "), ...roads].join("\n")
}

function small(random: Random) {
  const n = random(2, 8)
  return region(random, n, n - 1 + random(0, 6), random(1, 12), random(1, n))
}

function large(random: Random) {
  return region(random, 50000, 100000, 1000000, 50000)
}

function edges(random: Random) {
  const n = 50000
  const chain = Array.from({ length: n - 1 }, (_, i) => `${i + 1} ${i + 2} 1000000`)
  return [
    "2 1\n1 2 2\n1 2 5",
    "2 2\n1 1 1\n1 2 5\n2 1 3",
    [`${n} ${n - 1}`, `1 1 ${n}`, ...chain].join("\n"),
    [`${n} ${n - 1}`, `1 ${n} ${n / 2}`, ...chain].join("\n"),
    region(random, n, 100000, 1, n),
    region(random, n, 100000, 1000000, 3),
    region(random, 400, 100000, 1000000, 400),
    region(random, 120, 300, 100, 20),
  ]
}
