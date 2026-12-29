function build(random: Random, n: number, k: number, mixed = true) {
  const order = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const j = random(0, i)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const behind = Array<number>(n).fill(0)
  order.slice(1).forEach((canoe, i) => (behind[order[i] - 1] = canoe))
  return `${n} ${k} ${order[0]}\n${behind.join(" ")}`
}

function small(random: Random) {
  const n = random(1, 12)
  return build(random, n, random(1, n + 2))
}

function large(random: Random) {
  return build(random, 200000, 7)
}

function edges(random: Random) {
  const n = 200000
  return [
    "1 1 1\n0",
    "2 2 1\n2 0",
    "3 2 3\n0 1 2",
    build(random, n, 1),
    build(random, n, 2),
    build(random, n, n),
    build(random, n, n - 1),
    build(random, n / 2, n),
    build(random, n, 3, false),
    build(random, 2500, 13),
    build(random, 2500, 1250),
    build(random, 2499, 100),
  ]
}
