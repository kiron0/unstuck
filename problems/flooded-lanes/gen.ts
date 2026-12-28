function build(random: Random, rows: number, cols: number) {
  const wet = random(2, 8)
  const grid = Array.from({ length: rows }, () => Array.from({ length: cols }, () => (random(1, 10) <= wet ? "~" : ".")))
  grid[0][0] = "."
  grid[rows - 1][cols - 1] = "."
  return `${rows} ${cols}\n${grid.map((row) => row.join("")).join("\n")}`
}

function small(random: Random) {
  return build(random, random(1, 5), random(1, 5))
}

function large(random: Random) {
  return build(random, 500, 500)
}
