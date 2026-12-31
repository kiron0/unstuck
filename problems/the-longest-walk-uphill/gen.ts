function build(n: number, m: number, height: (row: number, column: number) => number) {
  const rows = Array.from({ length: n }, (_, row) => Array.from({ length: m }, (_, column) => height(row, column)).join(" "))
  return [`${n} ${m}`, ...rows].join("\n")
}

function small(random: Random) {
  const most = [2, 5, 9, 100][random(0, 3)]
  return build(random(1, 5), random(1, 5), () => random(1, most))
}

function large(random: Random) {
  return build(500, 500, (row, column) => 1000 * (row + column) + random(1, 1500))
}

function edges(random: Random) {
  return [
    "1 1\n1000000000",
    build(500, 500, (row, column) => row + column + 1),
    build(1, 250000, (_, column) => column + 1),
    build(250000, 1, (row) => 1000000000 - row),
    build(500, 500, () => 7),
    build(500, 500, (row, column) => row * 500 + (row % 2 ? 499 - column : column) + 1),
    build(500, 500, (row, column) => ((row + column) % 2 ? 1 : 1000000000)),
    build(500, 500, () => random(1, 1000000000)),
    build(2, 125000, (row, column) => 2 * column + row + 1),
    build(6, 6, (row, column) => row + column + 1),
    build(6, 6, (row, column) => row + column + random(1, 2)),
  ]
}
