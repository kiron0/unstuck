function solve(input: string) {
  const [, ...room] = input.trim().split("\n")
  const squares = room.flatMap((line, r) => [...line].flatMap((kind, c) => (kind === "#" ? [] : [{ r, c, kind }])))
  if (squares.length > 25) throw new Error("Too many squares for this way")
  type Square = (typeof squares)[number]
  const go = (path: Square[]): number => {
    const last = path[path.length - 1]
    if (last.kind === "P") return Number(path.length === squares.length)
    return squares
      .filter((next) => Math.abs(next.r - last.r) + Math.abs(next.c - last.c) === 1 && !path.includes(next))
      .reduce((sum, next) => sum + go([...path, next]), 0)
  }
  return go([squares.find((square) => square.kind === "D")!])
}
