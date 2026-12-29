function list<Item>(length: number, item: (i: number) => Item) {
  return Array.from({ length }, (_, i) => item(i))
}

function build(prices: number[], jobs: { pay: number; tools: Iterable<number> }[]) {
  const lines = jobs.map(({ pay, tools }) => {
    const needed = [...new Set(tools)]
    return [pay, needed.length, ...needed].join(" ")
  })
  return `${jobs.length} ${prices.length}\n${prices.join(" ")}\n${lines.join("\n")}`
}

function some(random: Random, m: number, least: number, most: number) {
  return list(random(least, most), () => random(1, m))
}

function small(random: Random) {
  const m = random(1, 6)
  return build(
    list(m, () => random(1, 12)),
    list(random(1, 7), () => ({ pay: random(1, 15), tools: some(random, m, 0, 3) })),
  )
}

function large(random: Random) {
  return build(
    list(200, () => random(1, 1000000)),
    list(200, () => ({ pay: random(1, 1000000), tools: some(random, 200, 1, 20) })),
  )
}

function edges(random: Random) {
  const M = 1000000
  return [
    "1 1\n5\n5 1 1",
    "1 1\n5\n6 0",
    "2 1\n5\n3 1 1\n3 1 1",
    "2 2\n5 5\n5 2 1 2\n5 1 1",
    build(list(200, () => M), list(200, () => ({ pay: M, tools: some(random, 200, 20, 20) }))),
    build(list(200, () => 1), list(200, () => ({ pay: M, tools: some(random, 200, 20, 20) }))),
    build(list(200, () => M), list(200, () => ({ pay: 1, tools: some(random, 200, 20, 20) }))),
    build(list(200, () => random(1, M)), list(200, (i) => ({ pay: random(1, M), tools: i < 199 ? [i + 1, i + 2] : [200] }))),
    build(list(20, () => random(M / 2, M)), list(200, () => ({ pay: random(1, M / 5), tools: list(20, (j) => j + 1) }))),
    build(list(200, () => random(1, M)), list(200, () => ({ pay: random(1, M), tools: some(random, 200, 2, 4) }))),
    build(list(12, () => random(1, 60)), list(14, () => ({ pay: random(1, 60), tools: some(random, 12, 1, 4) }))),
    build(list(8, () => random(20, 90)), list(14, () => ({ pay: random(1, 60), tools: some(random, 8, 1, 3) }))),
  ]
}
