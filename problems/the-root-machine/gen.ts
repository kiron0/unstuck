function build(cards: number[], steps: number[][]) {
  const last = steps[steps.length - 1]
  last[0] = 2
  return [`${cards.length} ${steps.length}`, cards.join(" "), ...steps.map((step) => step.join(" "))].join("\n")
}

function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function mixed(random: Random, n: number, q: number) {
  return list(q, () => [random(1, 2), ...[random(1, n), random(1, n)].sort((a, b) => a - b)])
}

function small(random: Random) {
  const n = random(1, 10)
  const most = [4, 30, 10000000000][random(0, 2)]
  return build(list(n, () => random(1, most)), mixed(random, n, random(1, 10)))
}

function large(random: Random) {
  return build(list(100000, () => random(1, 10000000000)), mixed(random, 100000, 100000))
}

function edges(random: Random) {
  const n = 100000
  const top = 10000000000
  const short = (length: number) => list(n, (i) => {
    const from = random(1, n - length)
    return [i % 3 ? 1 : 2, from, from + length]
  })
  return [
    "1 1\n10000000000\n2 1 1",
    "1 3\n9999999999\n1 1 1\n1 1 1\n2 1 1",
    build(list(n, () => top), list(n, (i) => [i < n - 8 ? 2 : 1, 1, n])),
    build(list(n, () => top), list(n, (i) => [1, i + 1, i + 1])),
    build(list(n, () => top), short(5)),
    build(list(n, () => 1), mixed(random, n, n)),
    build(list(n, (i) => (i % 1000 ? 1 : top)), short(500)),
    build(list(n, (i) => (100000 - (i % 1000)) ** 2 - (i % 2)), short(20)),
    build(list(2000, () => random(1, top)), mixed(random, 2000, 2000)),
    build(list(2000, () => random(1, 5)), mixed(random, 2000, 2000)),
  ]
}
