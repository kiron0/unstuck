function build(random: Random, heights: number[], mixed = true) {
  const n = heights.length
  const order = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = n - 1; mixed && i > 0; i--) {
    const j = random(0, i)
    const item = order[i]
    order[i] = order[j]
    order[j] = item
  }
  const own = new Array<number>(n)
  const next = new Array<number>(n)
  order.forEach((float, i) => {
    own[float - 1] = heights[i]
    next[float - 1] = order[i + 1] ?? 0
  })
  return `${n} ${order[0]}\n${own.join(" ")}\n${next.join(" ")}`
}

function list(length: number, height: (i: number) => number) {
  return Array.from({ length }, (_, i) => height(i))
}

function small(random: Random) {
  const top = random(1, 9)
  return build(random, list(random(1, 12), () => random(1, top)))
}

function large(random: Random) {
  const top = random(0, 1) ? 1000000000 : 50
  const n = 200000
  return build(random, list(n, (i) => (random(0, 2) ? random(1, top) : Math.max(1, Math.floor((top * (n - i)) / n)))))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    build(random, [1]),
    build(random, [top]),
    build(random, [1, 2]),
    build(random, [2, 1]),
    build(random, [5, 5]),
    build(random, [5, 3, 5, 4, 4]),
    build(random, list(n, () => 7)),
    build(random, list(n, (i) => i + 1)),
    build(random, list(n, (i) => top - i)),
    build(random, list(n, (i) => top - i), false),
    build(random, list(n, (i) => (i === n - 1 ? top : top - 1))),
    build(random, list(2000, () => random(1, 30))),
  ]
}
