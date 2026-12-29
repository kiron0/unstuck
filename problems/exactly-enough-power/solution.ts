function solve(input: string) {
  const [[, cols, k], ...city] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let rectangles = 0
  city.forEach((_, top) => {
    const sums = Array<number>(cols).fill(0)
    for (const row of city.slice(top)) {
      const seen = new Map([[0, 1]])
      let total = 0
      for (let c = 0; c < cols; c++) {
        sums[c] += row[c]
        total += sums[c]
        rectangles += seen.get(total - k) ?? 0
        seen.set(total, (seen.get(total) ?? 0) + 1)
      }
    }
  })

  return rectangles
}
