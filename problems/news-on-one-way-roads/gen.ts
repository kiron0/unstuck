function build(n: number, roads: number[][]) {
  return [`${n} ${roads.length}`, ...roads.map((road) => road.join(" "))].join("\n")
}

function mixed<Item>(random: Random, items: Item[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

function network(random: Random, n: number, m: number, most: number) {
  const names = [1, ...mixed(random, Array.from({ length: n - 1 }, (_, i) => i + 2))]
  const roads = Array.from({ length: m }, (_, i) => {
    if (i < n - 1) return [names[random(0, i)], names[i + 1], random(1, most)]
    const a = random(0, n - 1)
    return [names[a], names[(a + random(1, n - 1)) % n], random(1, most)]
  })
  return build(n, mixed(random, roads))
}

function nested(random: Random, n: number, extra: number) {
  const roads = [[1, n, 1000000]]
  for (let town = 2; town < n; town++) roads.push([town, town + 1, 10 * town], [town + 1, town, 10 * town])
  for (let i = 0; i < extra; i++) {
    const a = random(2, n - 1)
    roads.push([a, random(a + 1, n), 500000 + random(0, 1000)])
  }
  return build(n, mixed(random, roads))
}

function small(random: Random) {
  const n = random(2, 6)
  if (random(1, 6) === 1) {
    return build(n, Array.from({ length: random(1, 9) }, () => {
      const a = random(1, n)
      return [a, ((a - 1 + random(1, n - 1)) % n) + 1, random(1, 9)]
    }))
  }
  return network(random, n, random(n - 1, n + 7), random(3, 20))
}

function large(random: Random) {
  return network(random, 500, 5000, 1000000)
}

function edges(random: Random) {
  return [
    "2 1\n1 2 1000000",
    "2 1\n2 1 1",
    "4 4\n1 2 5\n3 4 1\n4 3 1\n2 1 1",
    nested(random, 500, 0),
    nested(random, 500, 4000),
    network(random, 500, 499, 1000000),
    network(random, 500, 5000, 1),
    network(random, 500, 5000, 5),
    network(random, 100, 5000, 1000000),
    build(500, Array.from({ length: 499 }, (_, i) => [i + 2, i < 498 ? i + 3 : 2, 7])),
    network(random, 7, 16, 9),
  ]
}
