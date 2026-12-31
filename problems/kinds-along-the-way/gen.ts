function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function build(random: Random, n: number, q: number, parent: (i: number) => number, kind: (i: number) => number, ask = () => [random(1, n), random(1, n)]) {
  const names = list(n, (i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const name = names[i]
    names[i] = names[j]
    names[j] = name
  }
  const kinds = list(n, (i) => kind(i))
  const paths = list(n - 1, (i) => (random(0, 1) ? [names[i + 1], names[parent(i + 1)]] : [names[parent(i + 1)], names[i + 1]]))
  return [`${n} ${q}`, kinds.join(" "), ...paths.map((path) => path.join(" ")), ...list(q, () => ask().join(" "))].join("\n")
}

function small(random: Random) {
  const n = random(1, 12)
  const reach = random(1, n)
  const most = random(1, n)
  return build(random, n, random(1, 8), (i) => random(Math.max(0, i - reach), i - 1), () => random(1, most))
}

function large(random: Random) {
  return build(random, 30000, 30000, (i) => random(Math.max(0, i - 3), i - 1), () => random(1, 30000))
}

function edges(random: Random) {
  const n = 30000
  return [
    "1 2\n1\n1 1\n1 1",
    "2 2\n1 1\n1 2\n1 2\n2 1",
    build(random, n, n, (i) => i - 1, () => random(1, n)),
    build(random, n, n, (i) => i - 1, (i) => i + 1),
    build(random, n, n, () => 0, () => random(1, 100)),
    build(random, n, n, (i) => (i - 1) >> 1, () => random(1, 50)),
    build(random, n, n, (i) => random(0, i - 1), () => random(1, n)),
    build(random, n, n, (i) => (i < 3 ? 0 : i - 2), () => random(1, 1000)),
    build(random, n, 1, (i) => i - 1, () => random(1, n)),
    build(random, 5, n, (i) => random(0, i - 1), () => random(1, 3)),
    build(random, 2000, 2000, (i) => random(Math.max(0, i - 5), i - 1), () => random(1, 40)),
    build(random, 2000, 2000, (i) => random(0, i - 1), () => random(1, 5)),
  ]
}
