function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function mixed(random: Random, items: number[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

function build(random: Random, n: number, near: (i: number) => number, nights: number[][], plain = false) {
  const names = plain ? list(n, (i) => i + 1) : mixed(random, list(n, (i) => i + 1))
  const paths = list(n - 1, (i) => `${names[i + 1]} ${names[near(i + 1)]}`)
  const lines = nights.map((bears) => [bears.length, ...mixed(random, bears.map((bear) => names[bear]))].join(" "))
  return [n, ...paths, nights.length, ...lines].join("\n")
}

function pick(random: Random, n: number, size: number) {
  const bears = new Set<number>()
  while (bears.size < size) bears.add(random(0, n - 1))
  return [...bears]
}

function small(random: Random) {
  const n = random(1, 9)
  const back = random(1, 8)
  const nights = list(random(1, 4), () => pick(random, n, random(1, Math.min(n, 4))))
  return build(random, n, (i) => random(Math.max(0, i - back), i - 1), nights)
}

function large(random: Random) {
  return build(random, 100000, (i) => random(0, i - 1), list(20000, () => pick(random, 100000, 5)))
}

function edges(random: Random) {
  const n = 100000
  const pairs = () => list(n / 2, () => pick(random, n, 2))
  const twos = list(n / 2, (i) => 2 * i)
  return [
    "1\n1\n1 1",
    "2\n1 2\n2\n2 2 1\n1 2",
    build(random, n, (i) => i - 1, [twos]),
    build(random, n, (i) => i - 1, pairs()),
    build(random, n, () => 0, [list(n - 1, (i) => i + 1)]),
    build(random, n, (i) => (i <= 40000 ? 0 : i - 40000), [[0, ...list(40000, (i) => i + 40001)]], true),
    build(random, n, (i) => (i - 1) >> 1, [list(n / 2, (i) => i + n / 2)]),
    build(random, n, (i) => (i % 2 ? Math.max(0, i - 2) : i - 1), list(10000, () => pick(random, n, 10))),
    build(random, n, (i) => random(Math.max(0, i - 3), i - 1), list(1000, () => pick(random, n, 100))),
    build(random, n, (i) => random(0, i - 1), list(n, () => pick(random, n, 1))),
    build(random, 11, (i) => random(0, i - 1), list(6, () => pick(random, 11, 3))),
  ]
}
