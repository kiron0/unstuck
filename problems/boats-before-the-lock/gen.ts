function build(boats: number[][]) {
  return [boats.length, ...boats.map((boat) => boat.join(" "))].join("\n")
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

function pick(random: Random, n: number, most: number) {
  const chosen = new Set<number>()
  while (chosen.size < n) chosen.add(random(1, most))
  return [...chosen]
}

function small(random: Random) {
  const n = random(1, 8)
  const fast = [3, 12][random(0, 1)]
  return build(pick(random, n, 20).map((distance) => [distance, random(1, fast)]))
}

function large(random: Random) {
  return build(pick(random, 200000, 1000000).map((distance) => [distance, random(1, 1000000)]))
}

function edges(random: Random) {
  const n = 200000
  const row = (length: number, boat: (i: number) => number[]) => Array.from({ length }, (_, i) => boat(i + 1))
  return [
    "1\n1000000 1",
    "2\n1000000 999999\n999999 999998",
    "2\n1000000 1000000\n999999 999999",
    build(row(n, (i) => [i, 1])),
    build(row(n, (i) => [i, i])),
    build(row(n, (i) => [i, 1000000 - i])),
    build(mix(random, row(n, (i) => [1000000 - i, Math.max(1, 1000000 - i - (i % 2))]))),
    build(row(n, (i) => [5 * i, Math.max(1, Math.floor((5 * i) / (1 + (i >> 12))))])),
    build(mix(random, row(3000, (i) => [6 * i, 6 * i >= 6000 ? i : 6]))),
    build(pick(random, 3000, 1000000).map((distance) => [distance, Math.max(1, Math.ceil(distance / random(1, 40)))])),
  ]
}
