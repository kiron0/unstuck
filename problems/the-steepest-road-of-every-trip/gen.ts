function mix<Item>(random: Random, items: Item[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    const item = items[i]
    items[i] = items[j]
    items[j] = item
  }
  return items
}

function build(random: Random, n: number, upper: (i: number) => number, steep: (i: number) => number) {
  const names = mix(random, Array.from({ length: n }, (_, i) => i + 1))
  const roads = Array.from({ length: n - 1 }, (_, i) => {
    const ends = mix(random, [names[i + 1], names[upper(i + 1)]])
    return `${ends.join(" ")} ${steep(i + 1)}`
  })
  return [n, ...mix(random, roads)].join("\n")
}

function small(random: Random) {
  const most = [2, 6, 100][random(0, 2)]
  const reach = random(1, 9)
  return build(random, random(2, 11), (i) => random(Math.max(0, i - reach), i - 1), () => random(1, most))
}

function large(random: Random) {
  return build(random, 200000, (i) => random(Math.max(0, i - 50), i - 1), () => random(1, 100000))
}

function edges(random: Random) {
  const n = 200000
  const top = 100000
  return [
    `2\n2 1 ${top}`,
    build(random, 3, (i) => i - 1, () => 1),
    build(random, n, (i) => i - 1, () => top),
    build(random, n, (i) => i - 1, (i) => (i + 1) >> 1),
    build(random, n, (i) => i - 1, (i) => (i & -i) % 100000 + 1),
    build(random, n, () => 0, () => random(1, top)),
    build(random, n, (i) => (i - 1) >> 1, (i) => 1 + (i % top)),
    build(random, n, (i) => random(0, i - 1), () => random(1, 3)),
    build(random, 1500, (i) => random(0, i - 1), () => random(1, top)),
    build(random, 1024, (i) => i - 1, (i) => i & -i),
  ]
}
