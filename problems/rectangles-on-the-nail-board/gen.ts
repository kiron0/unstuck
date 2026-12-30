function build(nails: number[][]) {
  return [nails.length, ...nails.map((nail) => nail.join(" "))].join("\n")
}

function board(random: Random, n: number, wide: number, high: number) {
  const nails = new Map<number, number[]>()
  while (nails.size < n) {
    const x = random(0, wide)
    const y = random(0, high)
    nails.set(x * 10000 + y, [x, y])
  }
  return build([...nails.values()])
}

function circle(squared: number) {
  const nails: number[][] = []
  for (let x = -1000; x <= 1000; x++) {
    const y = Math.round(Math.sqrt(Math.max(0, squared - x * x)))
    if (x * x + y * y !== squared) continue
    nails.push([x + 1000, y + 1000])
    if (y) nails.push([x + 1000, 1000 - y])
  }
  return nails
}

function small(random: Random) {
  const wide = random(1, 5)
  const high = random(1, 5)
  return board(random, random(1, Math.min(12, (wide + 1) * (high + 1))), wide, high)
}

function large(random: Random) {
  return board(random, 1000, 40, 40)
}

function edges(random: Random) {
  return [
    build([[0, 0]]),
    build([[0, 0], [2000, 0], [2000, 2000], [0, 2000]]),
    build([[1000, 0], [2000, 1000], [1000, 2000], [0, 1000]]),
    build(Array.from({ length: 1000 }, (_, i) => [i % 32, Math.floor(i / 32)])),
    build(Array.from({ length: 1000 }, (_, i) => [i, 2 * i])),
    build(circle(801125)),
    board(random, 1000, 2000, 2000),
    board(random, 90, 12, 12),
  ]
}
