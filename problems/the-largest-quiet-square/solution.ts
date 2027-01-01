function solve(input: string) {
  const [[h, w, limit], ...meadow] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const width = w + 1
  const totals = new Int32Array((h + 1) * width)
  const at = (row: number, column: number) => totals[row * width + column]
  let best = 0

  for (let row = 1; row <= h; row++) {
    for (let column = 1; column <= w; column++) {
      totals[row * width + column] =
        meadow[row - 1][column - 1] + at(row - 1, column) + at(row, column - 1) - at(row - 1, column - 1)
      const side = best + 1
      if (row < side || column < side) continue
      const ants = at(row, column) - at(row - side, column) - at(row, column - side) + at(row - side, column - side)
      if (ants <= limit) best = side
    }
  }

  return best
}
