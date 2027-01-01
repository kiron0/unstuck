function build(n: number, k: number, gap: (i: number) => number, height: (i: number) => number) {
  let place = 0
  const lines = Array.from({ length: n }, (_, i) => {
    if (i > 0) place += gap(i)
    return `${place} ${height(i)}`
  })
  return [`${n} ${k}`, ...lines].join("\n")
}

function small(random: Random) {
  const wide = [2, 6, 20][random(0, 2)]
  const high = [2, 10, 40][random(0, 2)]
  return build(random(1, 12), random(0, 3 * wide), () => random(1, wide), () => random(0, high))
}

function large(random: Random) {
  return build(200000, random(1000000, 100000000), () => random(1, 5000), () => random(0, 1000000000))
}

function edges(random: Random) {
  const n = 200000
  const top = 1000000000
  return [
    "1 5\n3 4",
    "2 0\n3 4\n4 4",
    `2 ${top}\n0 ${top}\n${top} ${top}`,
    `2 ${top - 1}\n0 ${top}\n${top} ${top}`,
    build(n, top, () => 5000, () => top),
    build(n, 1, () => 1, () => random(0, top)),
    build(n, 0, () => 1, () => random(0, top)),
    build(n, 100000, () => 1, (i) => i),
    build(n, 100000, () => 1, (i) => n - i),
    build(n, 100000, () => 1, (i) => 4 * (n - i)),
    build(n, 300, (i) => (i % 100 ? 1 : 1000), (i) => 200 - 2 * (i % 100)),
    build(3000, 50, () => random(1, 30), () => random(0, 100)),
    build(3000, 400, () => random(1, 9), () => random(0, 1000)),
  ]
}
