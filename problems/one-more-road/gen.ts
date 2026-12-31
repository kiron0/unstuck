function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function mix<Item>(random: Random, items: Item[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = items[i]
    items[i] = items[j]
    items[j] = item
  }
  return items
}

function build(random: Random, n: number, roads: number[][]) {
  const names = mix(random, list(n, (i) => i + 1))
  const mixed = mix(random, roads.map(([a, b]) => (random(0, 1) ? [names[a], names[b]] : [names[b], names[a]])))
  return [`${n} ${roads.length}`, ...mixed.map((road) => road.join(" "))].join("\n")
}

function network(random: Random, n: number, extra: number, reach: number) {
  const roads = list(n - 1, (i) => [i + 1, random(Math.max(0, i + 1 - reach), i)])
  for (let i = 0; i < extra; i++) {
    const a = random(1, n - 1)
    roads.push([a, random(Math.max(0, a - reach), a - 1)])
  }
  return roads
}

function small(random: Random) {
  const n = random(2, 8)
  return build(random, n, network(random, n, random(0, 4), random(1, n)))
}

function large(random: Random) {
  return build(random, 100000, network(random, 100000, 20000, 5))
}

function edges(random: Random) {
  const n = 100000
  return [
    "2 1\n2 1",
    "2 2\n1 2\n1 2",
    build(random, n, list(n - 1, (i) => [i, i + 1])),
    build(random, n, list(n, (i) => [i, (i + 1) % n])),
    build(random, n, list(n - 1, (i) => [0, i + 1])),
    build(random, n, list(n - 1, (i) => [i + 1, i >> 1])),
    build(random, n, [...list(n - 1, (i) => [i, i + 1]), ...list(n / 10 - 1, (i) => [10 * i, 10 * i + 5])]),
    build(random, n, [...list(n - 1, (i) => [i, i + 1]), ...list(n - 1, (i) => [i, i + 1])]),
    build(random, n, network(random, n, 100001, n)),
    build(random, 9, network(random, 9, 2, 3)),
    build(random, 9, network(random, 9, 3, 2)),
    build(random, 9, network(random, 9, 1, 9)),
  ]
}
