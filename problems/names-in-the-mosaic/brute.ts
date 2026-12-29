function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [rows, columns, n] = first.split(" ").map(Number)
  if (n * rows * columns > 60000) throw new Error("Too many names for this way")
  const floor = lines.slice(0, rows)
  const tiles = floor.flatMap((line, row) => [...line].map((letter, column) => ({ row, column, letter })))
  type Tile = (typeof tiles)[number]
  const trace = (name: string, path: Tile[]): boolean => {
    if (path.length === name.length) return true
    const last = path[path.length - 1]
    return tiles.some(
      (tile) =>
        tile.letter === name[path.length] &&
        !path.includes(tile) &&
        (!last || Math.abs(tile.row - last.row) + Math.abs(tile.column - last.column) === 1) &&
        trace(name, [...path, tile]),
    )
  }
  const places = lines.slice(rows).flatMap((name, i) => (trace(name, []) ? [i + 1] : []))
  return places.length ? `${places.length}\n${places.join(" ")}` : 0
}
