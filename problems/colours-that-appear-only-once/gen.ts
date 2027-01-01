function build(random: Random, n: number, colour: () => number, mixed = true) {
  const colours = Array.from({ length: n }, colour).sort((a, b) => a - b)
  const order = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const j = random(0, i)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const own = new Array<number>(n)
  const behind = new Array<number>(n)
  order.forEach((ring, place) => {
    own[ring - 1] = colours[place]
    behind[ring - 1] = order[place + 1] ?? 0
  })
  return `${n} ${order[0]}\n${own.join(" ")}\n${behind.join(" ")}`
}

function small(random: Random) {
  const most = [2, 6, 15][random(0, 2)]
  return build(random, random(1, 10), () => random(1, most))
}

function large(random: Random) {
  return build(random, 200000, () => random(1, 200000))
}

function edges(random: Random) {
  const n = 200000
  let count = 0
  const step = (size: number) => {
    count = 0
    return () => 1 + Math.floor(count++ / size)
  }
  return [
    "1 1\n5\n0",
    "2 1\n5 5\n2 0",
    "2 2\n7 5\n0 1",
    "3 1\n1 1 2\n2 3 0",
    "3 1\n1 2 2\n2 3 0",
    build(random, n, () => 1000000000),
    build(random, n, step(1)),
    build(random, n, step(2)),
    build(random, n - 1, step(2)),
    build(random, n, step(1), false),
    build(random, n, () => random(1, 1000000000)),
    build(random, n, () => (random(1, 100000) === 1 ? random(2, 1000000) : 1)),
    build(random, 2500, () => random(1, 2500)),
  ]
}
