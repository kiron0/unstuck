function solve(input: string) {
  const [size, ...grid] = input.trim().split("\n")
  const [rows, cols] = size.split(" ").map(Number)
  const best = Array.from({ length: rows }, () => Array<number>(cols).fill(Infinity))
  best[0][0] = 0
  for (let changed = true; changed; ) {
    changed = false
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const near = Math.min(best[r - 1]?.[c] ?? Infinity, best[r + 1]?.[c] ?? Infinity, best[r][c - 1] ?? Infinity, best[r][c + 1] ?? Infinity)
        const cost = near + (grid[r][c] === "~" ? 1 : 0)
        if (cost < best[r][c]) {
          best[r][c] = cost
          changed = true
        }
      }
    }
  }
  return best[rows - 1][cols - 1]
}
