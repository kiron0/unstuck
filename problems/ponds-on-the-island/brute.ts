function solve(input: string) {
  const [first, ...map] = input.trim().split("\n")
  const [h, w] = first.split(" ").map(Number)
  if (h * w > 1000) throw new Error("Too many squares for this way")
  const area = (row: number, column: number) => {
    const squares = new Set([`${row} ${column}`])
    for (const square of squares) {
      const [r, c] = square.split(" ").map(Number)
      const near = [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]
      for (const [y, x] of near) if (map[y]?.[x] === ".") squares.add(`${y} ${x}`)
    }
    return [...squares]
  }
  const ponds = new Map<string, number>()
  map.forEach((line, row) => {
    line.split("").forEach((letter, column) => {
      if (letter !== ".") return
      const squares = area(row, column)
      const sea = squares.some((square) => {
        const [r, c] = square.split(" ").map(Number)
        return r === 0 || c === 0 || r === h - 1 || c === w - 1
      })
      if (!sea) ponds.set(squares.sort()[0], squares.length)
    })
  })
  return `${ponds.size} ${Math.max(0, ...ponds.values())}`
}
