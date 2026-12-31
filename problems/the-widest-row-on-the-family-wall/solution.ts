function solve(input: string) {
  const [, ...below] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let row = [[1, 0]]
  let widest = 0

  while (row.length) {
    const start = row[0][1]
    widest = Math.max(widest, row[row.length - 1][1] - row[0][1] + 1)
    const next: number[][] = []
    for (const [picture, spot] of row) {
      const [left, right] = below[picture - 1]
      if (left) next.push([left, 2 * (spot - start)])
      if (right) next.push([right, 2 * (spot - start) + 1])
    }
    row = next
  }

  return widest
}
