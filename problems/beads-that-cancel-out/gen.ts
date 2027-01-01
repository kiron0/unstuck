function build(random: Random, chain: number[], mixed = true) {
  const n = chain.length
  const order = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const other = random(0, i)
    const bead = order[i]
    order[i] = order[other]
    order[other] = bead
  }
  const values = new Array<number>(n)
  const after = new Array<number>(n)
  order.forEach((bead, i) => {
    values[bead - 1] = chain[i]
    after[bead - 1] = order[i + 1] ?? 0
  })
  return `${n} ${order[0]}\n${values.join(" ")}\n${after.join(" ")}`
}

function list(length: number, value: (i: number) => number) {
  return Array.from({ length }, (_, i) => value(i))
}

function small(random: Random) {
  const top = random(1, 6)
  return build(random, list(random(1, 12), () => random(-top, top)))
}

function large(random: Random) {
  return build(random, list(200000, () => random(-1000000, 1000000)))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000
  return [
    build(random, [0]),
    build(random, [3]),
    build(random, [2, -2]),
    build(random, [1, 2, -3, 4]),
    build(random, [5, 0, 0, 1, -1, 7]),
    build(random, list(n, () => 0)),
    build(random, list(n, () => top)),
    build(random, list(n, (i) => (i % 2 ? top : -top))),
    build(random, list(n - 1, (i) => (i % 2 ? 1 : -1))),
    build(random, list(n, (i) => (i < n / 2 ? 1 : -1)), false),
    build(random, list(n, () => random(-1, 2))),
    build(random, list(1500, () => random(-20, 20))),
  ]
}
