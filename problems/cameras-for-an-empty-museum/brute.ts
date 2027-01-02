function solve(input: string) {
  const [size, ...grid] = input.trim().split("\n")
  const [h, w] = size.split(" ").map(Number)
  if (h * w > 16) throw new Error("Too many sets for this way")
  const free = (row: number, column: number) => grid[row]?.[column] === "."
  const views = new Set<number>()
  let goal = 0
  for (let row = 0; row < h; row++) {
    for (let column = 0; column < w; column++) {
      if (!free(row, column)) continue
      goal |= 1 << (row * w + column)
      for (const [y, x] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) {
        let view = 0
        for (let i = 0; free(row + i * y, column + i * x); i++) view |= 1 << ((row + i * y) * w + column + i * x)
        views.add(view)
      }
    }
  }
  const seen = new Set([0])
  let wave = [0]
  for (let cameras = 0; ; cameras++) {
    if (wave.includes(goal)) return cameras
    const next: number[] = []
    for (const set of wave) {
      for (const view of views) {
        if (seen.has(set | view)) continue
        seen.add(set | view)
        next.push(set | view)
      }
    }
    wave = next
  }
}
