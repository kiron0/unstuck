function island(n: number, m: number, height: (row: number, column: number) => number) {
  const rows = Array.from({ length: n }, (_, row) => Array.from({ length: m }, (_, column) => height(row, column)).join(" "))
  return [`${n} ${m}`, ...rows].join("\n")
}

function small(random: Random) {
  const most = random(1, 9)
  return island(random(1, 6), random(1, 6), () => random(0, most))
}

function large(random: Random) {
  return island(500, 500, (row, column) => 1000 - Math.abs(row - 250) - Math.abs(column - 250) + random(0, 3))
}

function edges(random: Random) {
  const n = 500
  const snake = (row: number, column: number) => {
    if (row % 2 && column !== (row % 4 === 1 ? n - 1 : 0)) return 1000000000
    return 5
  }
  return [
    "1 1\n0",
    island(1, n, () => random(0, 1000000000)),
    island(n, 1, () => random(0, 1000000000)),
    island(n, n, () => 7),
    island(n, n, snake),
    island(n, n, (row, column) => row * n + column),
    island(n, n, (row, column) => Math.abs(row - column)),
    island(n, n, () => random(0, 1000000000)),
    island(25, 25, () => random(0, 4)),
  ]
}
