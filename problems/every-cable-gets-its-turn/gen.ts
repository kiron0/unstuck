function build(n: number, cables: number[][]) {
  return [`${n} ${cables.length}`, ...cables.map((cable) => cable.join(" "))].join("\n")
}

function mixed<Item>(random: Random, items: Item[]) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = random(0, i)
    ;[items[i], items[j]] = [items[j], items[i]]
  }
  return items
}

function network(random: Random, n: number, m: number, near: (i: number) => number, price: (i: number) => number) {
  const names = mixed(random, Array.from({ length: n }, (_, i) => i + 1))
  const cables = Array.from({ length: m }, (_, i) => {
    if (i < n - 1) return [names[i + 1], names[near(i + 1)], price(i)]
    const a = random(0, n - 2)
    return [names[a], names[random(a + 1, n - 1)], price(i)]
  })
  return build(n, mixed(random, cables))
}

function small(random: Random) {
  const n = random(2, 8)
  const most = random(1, 12)
  return network(random, n, random(n - 1, n + 7), (i) => random(0, i - 1), () => random(1, most))
}

function large(random: Random) {
  return network(random, 100000, 200000, (i) => random(0, i - 1), () => random(1, 1000000))
}

function edges(random: Random) {
  const n = 100000
  const m = 200000
  const any = () => random(1, 1000000)
  const doubled = (i: number) => {
    let level = 1
    while (i % 2 === 0) {
      i /= 2
      level++
    }
    return level
  }
  return [
    "2 1\n1 2 1000000",
    "2 3\n1 2 5\n2 1 5\n1 2 9",
    network(random, n, n - 1, (i) => i - 1, any),
    network(random, n, m, (i) => i - 1, () => 1000000),
    network(random, 65536, m, (i) => i - 1, (i) => (i < 65535 ? doubled(i + 1) : random(1, 20))),
    network(random, n, m, () => 0, (i) => (i % 1000000) + 1),
    network(random, n, m, (i) => i - 1, (i) => (i < n - 1 ? i + 1 : any())),
    network(random, 50, m, (i) => i - 1, any),
    network(random, 128, 400, (i) => i - 1, (i) => (i < 127 ? 10 * doubled(i + 1) : random(1, 90))),
    network(random, 100, 500, (i) => random(0, i - 1), () => random(1, 1000)),
  ]
}
