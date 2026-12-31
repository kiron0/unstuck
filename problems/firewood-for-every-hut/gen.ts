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

function build(random: Random, have: number[], need: number[], upper: (i: number) => number, longest: number) {
  const n = have.length
  const names = mix(random, list(n, (i) => i))
  const paths = mix(random, list(n - 1, (i) => {
    const ends = mix(random, [names[i + 1] + 1, names[upper(i + 1)] + 1])
    return `${ends.join(" ")} ${random((longest + 1) >> 1, longest)}`
  }))
  const placed = (baskets: number[]) => {
    const line = new Array<number>(n)
    baskets.forEach((count, i) => (line[names[i]] = count))
    return line.join(" ")
  }
  return [n, placed(have), placed(need), ...paths].join("\n")
}

function small(random: Random) {
  const n = random(2, 8)
  const have = list(n, () => random(0, 2))
  const need = [...have]
  for (let i = random(0, 6); i > 0; i--) {
    const from = random(0, n - 1)
    const to = random(0, n - 1)
    if (need[from] === 0) continue
    need[from]--
    need[to]++
  }
  return build(random, have, need, (i) => random(0, i - 1), random(1, 9))
}

function large(random: Random) {
  const have = list(200000, () => random(0, 1000))
  return build(random, have, mix(random, [...have]), (i) => random(Math.max(0, i - 20), i - 1), 100)
}

function edges(random: Random) {
  const n = 200000
  const halves = list(n, (i) => (i < n / 2 ? 1000 : 0))
  const turned = [...halves].reverse()
  const any = list(n, () => random(0, 1000))
  return [
    "2\n0 0\n0 0\n1 2 1",
    "2\n1000 0\n0 1000\n2 1 100",
    build(random, halves, turned, (i) => i - 1, 100),
    build(random, turned, halves, (i) => i - 1, 100),
    build(random, halves, turned, () => 0, 100),
    build(random, any, any, (i) => i - 1, 100),
    build(random, any, mix(random, [...any]), (i) => (i - 1) >> 1, 100),
    build(random, any, mix(random, [...any]), (i) => random(0, i - 1), 1),
    build(random, [...list(39, () => 0), 6], [0, 1, 1, 1, 1, 1, 1, ...list(33, () => 0)], (i) => i - 1, 50),
  ]
}
