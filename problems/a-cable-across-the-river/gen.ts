function build(l: number, r: number, price: (i: number, j: number) => number) {
  const rows = Array.from({ length: l }, (_, i) => Array.from({ length: r }, (_, j) => price(i, j)).join(" "))
  return `${l} ${r}\n${rows.join("\n")}`
}

function small(random: Random) {
  const l = random(1, 5)
  const r = random(1, Math.floor(11 / l) > 5 ? 5 : Math.floor(11 / l))
  const top = random(1, 20)
  return build(l, r, () => (random(0, 3) ? random(1, top) : random(0, 2)))
}

function large(random: Random) {
  return build(random(40, 50), 10, () => random(0, 1000000))
}

function edges(random: Random) {
  const top = 1000000
  return [
    build(1, 1, () => 0),
    build(1, 1, () => 7),
    build(1, 10, (_, j) => j + 1),
    build(50, 1, (i) => i),
    build(2, 5, (i, j) => (i + 1) * (j + 1)),
    build(3, 3, (i, j) => (i === 0 ? [9, 1, 1][j] : [1, 9, 9][j])),
    build(4, 3, (i, j) => (i === 0 && j > 0 ? 1 : j === 0 && i > 0 ? 2 : 50)),
    build(50, 10, () => top),
    build(50, 10, () => 0),
    build(50, 10, (i, j) => (i === 7 ? j : j === 3 ? 5 : top)),
    build(10, 10, (i, j) => (i === j ? 1 : 2)),
    build(3, 10, () => random(1, 100)),
    build(50, 10, (i, j) => ((i * 37 + j * 91) % 100) + 1),
  ]
}
