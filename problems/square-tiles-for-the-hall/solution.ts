function solve(input: string) {
  const [h, w] = input.trim().split(" ").map(Number)
  const heights = new Array<number>(w).fill(0)
  let best = h * w

  const lay = (tiles: number) => {
    if (tiles >= best) return
    const low = Math.min(...heights)
    if (low === h) {
      best = tiles
      return
    }

    const start = heights.indexOf(low)
    let end = start
    while (end < w && heights[end] === low) end++
    const most = Math.min(end - start, h - low)
    for (let size = most; size > 0; size--) {
      heights.fill(low + size, start, start + size)
      lay(tiles + 1)
      heights.fill(low, start, start + size)
    }
  }

  lay(0)
  return String(best)
}
