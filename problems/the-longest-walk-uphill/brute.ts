function solve(input: string) {
  const [[n, m], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 36) throw new Error("Too many fields for this way")
  const counts = new Map<number, number>()
  const walk = (row: number, column: number, length: number) => {
    counts.set(length, (counts.get(length) ?? 0) + 1)
    for (const [down, right] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
      const height = rows[row + down]?.[column + right]
      if (height !== undefined && height > rows[row][column]) walk(row + down, column + right, length + 1)
    }
  }
  rows.forEach((heights, row) => heights.forEach((_, column) => walk(row, column, 1)))
  const best = Math.max(...counts.keys())
  return `${best} ${counts.get(best)}`
}
