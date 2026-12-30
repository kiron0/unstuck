function build(trees: number[][]) {
  return [trees.length, ...trees.map((tree) => tree.join(" "))].join("\n")
}

function park(random: Random, n: number, wide: number, high: number) {
  const trees = new Map<number, number[]>()
  while (trees.size < n) {
    const x = random(0, wide)
    const y = random(0, high)
    trees.set(x * 10000 + y, [x, y])
  }
  return build([...trees.values()])
}

function small(random: Random) {
  const wide = random(1, 5)
  const high = random(1, 5)
  return park(random, random(1, Math.min(14, (wide + 1) * (high + 1))), wide, high)
}

function large(random: Random) {
  return park(random, 2000, 50, 50)
}

function edges(random: Random) {
  return [
    build([[0, 0]]),
    build([[0, 0], [5000, 0], [5000, 5000], [0, 5000]]),
    build([[2500, 0], [5000, 2500], [2500, 5000], [0, 2500]]),
    build(Array.from({ length: 2000 }, (_, i) => [i % 50, Math.floor(i / 50)])),
    build(Array.from({ length: 2000 }, (_, i) => [5000 - (i % 45), 4950 + Math.floor(i / 45)])),
    build(Array.from({ length: 2000 }, (_, i) => [2 * i, 2 * i])),
    park(random, 2000, 5000, 5000),
    park(random, 300, 20, 20),
  ]
}
