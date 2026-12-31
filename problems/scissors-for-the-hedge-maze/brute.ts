function solve(input: string) {
  const [size, ...maze] = input.trim().split("\n")
  const [h, w, k] = size.split(" ").map(Number)
  if (h * w > 100) throw new Error("The maze is too large for this way")
  const steps = Array.from({ length: h }, () => Array.from({ length: w }, () => new Array<number>(k + 1).fill(Infinity)))
  steps[0][0][0] = 0
  for (let changed = true; changed; ) {
    changed = false
    for (let r = 0; r < h; r++) {
      for (let c = 0; c < w; c++) {
        const near = [steps[r - 1]?.[c], steps[r + 1]?.[c], steps[r][c - 1], steps[r][c + 1]]
        const cost = maze[r][c] === "#" ? 1 : 0
        for (let used = cost; used <= k; used++) {
          const best = Math.min(...near.map((other) => (other ? other[used - cost] + 1 : Infinity)))
          if (best >= steps[r][c][used]) continue
          steps[r][c][used] = best
          changed = true
        }
      }
    }
  }
  const best = Math.min(...steps[h - 1][w - 1])
  return String(best === Infinity ? -1 : best)
}
