function solve(input: string) {
  const [[rows, cols], ...heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (rows * cols > 900) throw new Error("Too many places for this way")
  const levels = new Set([0])
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (r) levels.add(Math.abs(heights[r][c] - heights[r - 1][c]))
      if (c) levels.add(Math.abs(heights[r][c] - heights[r][c - 1]))
    }
  }
  for (const level of [...levels].sort((one, other) => one - other)) {
    const seen = new Set(["0 0"])
    let wave = [[0, 0]]
    for (let steps = 0; wave.length; steps++) {
      if (wave.some(([r, c]) => r === rows - 1 && c === cols - 1)) return `${level} ${steps}`
      const next: number[][] = []
      for (const [r, c] of wave) {
        for (const [y, x] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
          const height = heights[y]?.[x]
          if (height === undefined || Math.abs(height - heights[r][c]) > level || seen.has(`${y} ${x}`)) continue
          seen.add(`${y} ${x}`)
          next.push([y, x])
        }
      }
      wave = next
    }
  }
  return -1
}
