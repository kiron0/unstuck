function build(r: number, c: number, tree: (row: number, column: number) => number) {
  const rows = Array.from({ length: r }, (_, i) => Array.from({ length: c }, (_, j) => tree(i, j)).join(" "))
  return [`${r} ${c}`, ...rows].join("\n")
}

function small(random: Random) {
  const most = random(1, 9)
  return build(random(1, 5), random(2, 5), () => random(0, most))
}

function large(random: Random) {
  return build(100, 100, () => random(0, 1000))
}

function edges(random: Random) {
  return [
    "1 2\n0 0",
    "1 2\n1000 1000",
    build(1, 100, () => random(0, 1000)),
    build(100, 2, () => random(0, 1000)),
    build(100, 100, () => 1000),
    build(100, 100, () => 0),
    build(100, 100, (_, column) => (column === 50 ? 1000 : 0)),
    build(100, 100, () => (random(1, 40) === 1 ? 1000 : 0)),
    build(100, 100, (row, column) => ((row + column) % 7 ? 1 : 900)),
    build(6, 9, () => random(0, 20)),
  ]
}
