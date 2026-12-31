function build(stickers: number[], pieces: number[][]) {
  return [`${stickers.length} ${pieces.length}`, stickers.join(" "), ...pieces.map((piece) => piece.join(" "))].join("\n")
}

function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function cut(random: Random, n: number, q: number) {
  return list(q, () => [random(1, n), random(1, n)].sort((a, b) => a - b))
}

function small(random: Random) {
  const n = random(1, 12)
  const most = random(1, 8)
  return build(list(n, () => random(1, most)), cut(random, n, random(1, 6)))
}

function large(random: Random) {
  return build(list(100000, () => random(1, 9000)), cut(random, 100000, 100000))
}

function edges(random: Random) {
  const n = 100000
  const order = list(n, (i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return [
    "1 1\n1\n1 1",
    "1 1\n1000000000\n1 1",
    build(list(n, (i) => i + 1), cut(random, n, n)),
    build(list(n, (i) => n - i), cut(random, n, n)),
    build(order, list(n, (i) => [(i % 50) + 1, n - (i % 70)])),
    build(list(n, () => 1), cut(random, n, n)),
    build(list(n, (i) => (i % 65536) + 1), list(n, (i) => [(i % 30000) + 1, n - (i % 4000)])),
    build(list(n, () => random(1, 1000000000)), cut(random, n, n)),
    build(list(2000, () => random(1, 300)), cut(random, 2000, 2000)),
    build(list(2000, (i) => (i % 40) + 1), cut(random, 2000, 2000)),
  ]
}
