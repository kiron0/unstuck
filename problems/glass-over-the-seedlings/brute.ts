function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n")
  const [h, w] = size.split(" ").map(Number)
  if (h * w > 20) throw new Error("Too many ways for this way")
  function fewest(grid: string[][]): number {
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (grid[y][x] !== "*") continue
        let best = Infinity
        for (const [dy, dx] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
          const next = grid.map((row) => [...row])
          next[y][x] = "."
          if (next[y + dy]?.[x + dx]) next[y + dy][x + dx] = "."
          best = Math.min(best, 1 + fewest(next))
        }
        return best
      }
    }
    return 0
  }
  return fewest(rows.map((row) => [...row]))
}
