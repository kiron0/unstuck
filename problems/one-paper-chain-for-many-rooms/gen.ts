function build(order: number[], k: number) {
  const behind = new Array<number>(order.length).fill(0)
  order.forEach((ring, i) => (behind[ring - 1] = order[i + 1] ?? 0))
  return `${order.length} ${k} ${order[0]}\n${behind.join(" ")}`
}

function row(n: number) {
  return Array.from({ length: n }, (_, i) => i + 1)
}

function mixed(random: Random, n: number) {
  const order = row(n)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const ring = order[i]
    order[i] = order[j]
    order[j] = ring
  }
  return order
}

function small(random: Random) {
  return build(mixed(random, random(1, 14)), random(1, 9))
}

function large(random: Random) {
  return build(mixed(random, 200000), random(2, 1000))
}

function edges(random: Random) {
  const n = 200000
  return [
    build([1], 1),
    build([1], 5),
    build([2, 1], 2),
    build([2, 1, 3], 2),
    build(row(7), 3),
    build(row(8), 5),
    build(row(n), 1),
    build(row(n), n),
    build(row(n).reverse(), n - 1),
    build(row(3), n),
    build(mixed(random, 199999), 100000),
    build(mixed(random, n), 7),
  ]
}
