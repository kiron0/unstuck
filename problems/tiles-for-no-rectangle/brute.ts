function solve(input: string) {
  const [, ...boxes] = input.trim().split("\n").map(Number)
  if (boxes.length > 100 || boxes.some((tiles) => tiles > 1e12)) throw new Error("Too many tiles for this way")
  return boxes.map((tiles) => {
    for (let rows = 2; rows * rows <= tiles; rows++) if (tiles % rows === 0) return "rectangle"
    return "row"
  }).join("\n")
}
