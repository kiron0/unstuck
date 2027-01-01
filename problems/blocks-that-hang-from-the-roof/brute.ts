function solve(input: string) {
  const lines = input.trim().split("\n")
  const [h, w, q] = lines[0].split(" ").map(Number)
  if (h * w * q > 3000000) throw new Error("Too many searches for this way")
  let grid = lines.slice(1, h + 1).map((line) => [...line])
  const answers: number[] = []
  const count = () => grid.flat().filter((square) => square === "#").length
  for (const line of lines.slice(h + 1)) {
    const [row, column] = line.split(" ").map(Number)
    grid[row - 1][column - 1] = "."
    const before = count()
    const safe = grid.map((squares) => squares.map(() => "."))
    const walk = grid[0].flatMap((square, i) => (square === "#" ? [[0, i]] : []))
    for (const [y, x] of walk) safe[y][x] = "#"
    for (const [y, x] of walk) {
      for (const [b, a] of [[y - 1, x], [y + 1, x], [y, x - 1], [y, x + 1]]) {
        if (grid[b]?.[a] !== "#" || safe[b][a] === "#") continue
        safe[b][a] = "#"
        walk.push([b, a])
      }
    }
    grid = safe
    answers.push(before - count())
  }
  return answers.join("\n")
}
