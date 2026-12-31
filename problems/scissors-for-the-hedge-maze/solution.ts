function solve(input: string) {
  const [size, ...maze] = input.trim().split("\n")
  const [h, w, k] = size.split(" ").map(Number)
  const most = new Int8Array(h * w).fill(-1)
  most[0] = k

  let wave = [[0, 0, k]]
  for (let steps = 0; wave.length > 0; steps++) {
    const next: number[][] = []
    for (const [row, column, left] of wave) {
      if (row === h - 1 && column === w - 1) return String(steps)
      for (const [down, right] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
        const r = row + down
        const c = column + right
        if (r < 0 || r >= h || c < 0 || c >= w) continue
        const field = r * w + c
        const cuts = maze[r][c] === "#" ? left - 1 : left
        if (cuts < 0 || most[field] >= cuts) continue
        most[field] = cuts
        next.push([r, c, cuts])
      }
    }
    wave = next
  }

  return "-1"
}
