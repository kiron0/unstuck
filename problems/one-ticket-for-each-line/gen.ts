function build(n: number, start: number, goal: number, lines: number[][]) {
  return [`${n} ${lines.length} ${start} ${goal}`, ...lines.map((stops) => [stops.length, ...stops].join(" "))].join("\n")
}

function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function pick(random: Random, count: number, low: number, high: number) {
  const chosen = new Set<number>()
  while (chosen.size < count) chosen.add(random(low, high))
  return [...chosen]
}

function mix(random: Random, items: number[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = items[i]
    items[i] = items[j]
    items[j] = item
  }
  return items
}

function small(random: Random) {
  const n = random(2, 12)
  const longest = Math.min(n, random(2, 4))
  const lines = list(random(1, 8), () => pick(random, random(2, longest), 1, n))
  return build(n, random(1, n), random(1, n), lines)
}

function large(random: Random) {
  const n = 200000
  const lines = list(100000, (i) => {
    const from = Math.min(n - 60, 1 + i * 2)
    return pick(random, 5, from, from + 60)
  })
  return build(n, 1 + random(0, 40), n - random(0, 40), lines)
}

function edges(random: Random) {
  const n = 200000
  const names = mix(random, list(100001, (i) => i + 1))
  return [
    "2 1 1 1\n2 1 2",
    "3 1 3 3\n2 1 2",
    "3 1 3 1\n2 1 2",
    build(100001, names[0], names[100000], list(100000, (i) => (i % 2 ? [names[i], names[i + 1]] : [names[i + 1], names[i]]))),
    build(n, 2, n, list(100000, (i) => [1, i + 2, i + 100001].filter((stop, at) => at === 0 || stop > 1))),
    build(n, n, 1, [list(n, (i) => i + 1), list(n, (i) => n - i), list(100000, (i) => 2 * i + 1)]),
    build(n, 1, n, list(500, (i) => list(1000, (j) => (j ? 1 + ((i * 399 + j * 7) % n) : i % 2 ? 199999 - i : 199000 - i)).filter((stop, at, all) => all.indexOf(stop) === at))),
    build(n, 3, 4, list(1000, (i) => [2 * i + 1, 2 * i + 3, 2 * i + 5])),
    build(1500, 1, 1500, list(1200, () => { const from = random(1, 1490); return pick(random, 3, from, from + 10) })),
    build(1000, 1000, 1, list(900, () => { const from = random(1, 992); return pick(random, 4, from, from + 8) })),
  ]
}
