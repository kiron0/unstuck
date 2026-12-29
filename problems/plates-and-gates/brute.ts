function solve(input: string) {
  const [size, ...maze] = input.trim().split("\n")
  const [rows, cols] = size.split(" ").map(Number)
  if (rows * cols > 150) throw new Error("Too many places for this way")
  const start = maze.findIndex((row) => row.includes("S"))
  let wave = new Set([`${start} ${maze[start].indexOf("S")} `])
  for (let steps = 0; steps <= rows * cols * 64; steps++) {
    const next = new Set<string>()
    for (const state of wave) {
      const [r, c, open] = state.split(" ")
      const [row, col] = [Number(r), Number(c)]
      if (maze[row][col] === "X") return steps
      for (const [y, x] of [[row + 1, col], [row - 1, col], [row, col + 1], [row, col - 1]]) {
        const sign = maze[y]?.[x] ?? "#"
        if (sign === "#" || ("ABCDEF".includes(sign) && !open.includes(sign.toLowerCase()))) continue
        const letters = open.includes(sign) ? open.replace(sign, "") : open + sign
        const after = "abcdef".includes(sign) ? [...letters].sort().join("") : open
        next.add(`${y} ${x} ${after}`)
      }
    }
    if (steps > 2 * rows * cols && steps > 400) return -1
    wave = next
  }
  return -1
}
