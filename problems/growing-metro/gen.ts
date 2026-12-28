function shuffled(random: Random, n: number) {
  const order = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

function build(random: Random, n: number, m: number, top: number) {
  const lines = Array.from({ length: m }, () => {
    const a = random(1, n)
    return `${a} ${((a + random(1, n - 1) - 1) % n) + 1} ${random(1, top)}`
  })
  return `${n} ${m}\n${shuffled(random, n).join(" ")}\n${lines.join("\n")}`
}

function small(random: Random) {
  const n = random(2, 7)
  return build(random, n, random(1, 12), random(1, 20))
}

function large(random: Random) {
  return build(random, 250, 30000, 1000000)
}

function edges(random: Random) {
  const n = 250
  const order = Array.from({ length: n }, (_, i) => i + 1)
  const chain = order.slice(1).map((i) => `${i - 1} ${i} 1000000`)
  const list = (opening: number[], lines: string[]) => `${n} ${lines.length}\n${opening.join(" ")}\n${lines.join("\n")}`
  return [
    "2 1\n1 2\n1 2 1000000",
    "2 2\n2 1\n1 2 5\n2 1 3",
    "4 3\n2 3 1 4\n1 2 1\n2 3 1\n3 4 1",
    list(order, chain),
    list([...order].reverse(), chain),
    list(shuffled(random, n), chain),
    list([...order.slice(1, -1), 1, n], chain),
    list(order, order.slice(1).map((i) => `1 ${i} 1000000`)),
    list([...order].reverse(), order.slice(1).map((i) => `1 ${i} 1000000`)),
    list(order, ["1 2 7"]),
    build(random, n, 300, 1000000),
    build(random, n, 30000, 1),
  ]
}
