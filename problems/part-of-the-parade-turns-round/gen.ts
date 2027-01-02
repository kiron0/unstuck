function build(order: number[], a: number, b: number) {
  const links = new Array<number>(order.length).fill(0)
  order.forEach((elephant, i) => (links[elephant - 1] = order[i + 1] ?? 0))
  return `${order.length} ${a} ${b} ${order[0]}\n${links.join(" ")}`
}

function shuffled(random: Random, n: number) {
  const order = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const item = order[i]
    order[i] = order[j]
    order[j] = item
  }
  return order
}

function small(random: Random) {
  const n = random(1, 12)
  const a = random(1, n)
  return build(shuffled(random, n), a, random(a, n))
}

function large(random: Random) {
  const n = 200000
  const a = random(1, n)
  return build(shuffled(random, n), a, random(a, n))
}

function edges(random: Random) {
  const n = 200000
  const line = Array.from({ length: n }, (_, i) => i + 1)
  return [
    build([1], 1, 1),
    build([1, 2], 1, 2),
    build([2, 1], 2, 2),
    build([3, 1, 2], 1, 3),
    build([4, 1, 3, 2], 2, 4),
    build([1, 2, 3, 4, 5], 1, 4),
    build(line, 1, n),
    build(line, n, n),
    build(line, 2, n - 1),
    build(shuffled(random, n), 1, n),
    build(shuffled(random, n), 1, 1),
  ]
}
