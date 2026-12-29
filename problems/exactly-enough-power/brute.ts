function solve(input: string) {
  const [[rows, cols, k], ...city] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if ((rows * cols) ** 2 > 4000000) throw new Error("Too many blocks for this way")
  const totals = Array.from({ length: rows + 1 }, () => Array<number>(cols + 1).fill(0))
  let rectangles = 0
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      totals[r][c] = city[r - 1][c - 1] + totals[r - 1][c] + totals[r][c - 1] - totals[r - 1][c - 1]
      for (let top = 0; top < r; top++) {
        for (let left = 0; left < c; left++) {
          if (totals[r][c] - totals[top][c] - totals[r][left] + totals[top][left] === k) rectangles++
        }
      }
    }
  }
  return rectangles
}
