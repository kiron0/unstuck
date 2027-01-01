function build(order: number[]) {
  const behind = new Array<number>(order.length).fill(0)
  order.forEach((boat, i) => (behind[boat - 1] = order[i + 1] ?? 0))
  return `${order.length} ${order[0]}\n${behind.join(" ")}`
}

function row(n: number) {
  return Array.from({ length: n }, (_, i) => i + 1)
}

function mixed(random: Random, n: number) {
  const order = row(n)
  for (let i = n - 1; i > 0; i--) {
    const j = random(0, i)
    const boat = order[i]
    order[i] = order[j]
    order[j] = boat
  }
  return order
}

function small(random: Random) {
  return build(mixed(random, random(1, 12)))
}

function large(random: Random) {
  return build(mixed(random, 200000))
}

function edges(random: Random) {
  return [
    build([1]),
    build([1, 2]),
    build([2, 1]),
    build([3, 2, 1]),
    build(row(4)),
    build(row(5)),
    build(row(6)),
    build(row(200000)),
    build(row(200000).reverse()),
    build(mixed(random, 199999)),
    build(row(199999)),
  ]
}
