function solve(input: string) {
  const [size, ...grid] = input.trim().split("\n")
  const [rows, cols] = size.split(" ").map(Number)
  const steps = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  const done = new Uint8Array(rows * cols)
  let current = [0]
  for (let pumps = 0; ; pumps++) {
    const later: number[] = []
    while (current.length) {
      const block = current.pop()!
      if (done[block]) continue
      done[block] = 1
      if (block === rows * cols - 1) return pumps
      for (const [down, right] of steps) {
        const r = Math.floor(block / cols) + down
        const c = (block % cols) + right
        if (r < 0 || r >= rows || c < 0 || c >= cols) continue
        const list = grid[r][c] === "~" ? later : current
        list.push(r * cols + c)
      }
    }
    current = later
  }
}
