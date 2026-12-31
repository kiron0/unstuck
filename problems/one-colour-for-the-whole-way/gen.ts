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

function build(random: Random, n: number, q: number, upper: (i: number) => number, colour: (i: number) => number) {
  const names = mix(random, list(n, (i) => i + 1))
  const paths = mix(random, list(n - 1, (i) => {
    const ends = mix(random, [names[i + 1], names[upper(i + 1)]])
    return `${ends.join(" ")} ${colour(i + 1)}`
  }))
  return [`${n} ${q}`, ...paths, ...list(q, () => `${random(1, n)} ${random(1, n)}`)].join("\n")
}

function small(random: Random) {
  const n = random(1, 11)
  const kinds = random(1, 4)
  const reach = random(1, 10)
  return build(random, n, random(1, 8), (i) => random(Math.max(0, i - reach), i - 1), () => random(1, kinds))
}

function large(random: Random) {
  return build(random, 100000, 100000, (i) => random(Math.max(0, i - 6), i - 1), () => random(1, 20))
}

function edges(random: Random) {
  const n = 100000
  return [
    "1 1\n1 1",
    "2 2\n2 1 20\n1 2\n2 2",
    build(random, n, n, (i) => i - 1, (i) => (i % 20) + 1),
    build(random, n, n, (i) => i - 1, () => 20),
    build(random, n, n, () => 0, () => random(1, 2)),
    build(random, n, n, (i) => (i - 1) >> 1, () => random(1, 20)),
    build(random, n, n, (i) => random(0, i - 1), () => random(1, 20)),
    build(random, n, n, (i) => (i < n / 2 ? i - 1 : i - n / 2), (i) => (i < n / 2 ? 1 : 2)),
    build(random, 900, 900, (i) => random(Math.max(0, i - 3), i - 1), () => random(1, 5)),
    build(random, 65537, n, (i) => i - 1, (i) => 1 + Math.min(19, Math.floor(i / 5000))),
  ]
}
