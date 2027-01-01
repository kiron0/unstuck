function solve(input: string) {
  const [size, ...meadow] = input.trim().split("\n")
  const [h, w] = size.split(" ").map(Number)

  const neighbours = (field: number) => {
    const row = Math.floor(field / w)
    const column = field % w
    return [[row, column + 1], [row + 1, column], [row, column - 1], [row - 1, column]]
      .filter(([r, c]) => meadow[r]?.[c] === ".")
      .map(([r, c]) => r * w + c)
  }

  const partner = new Int32Array(h * w).fill(-1)
  let asked = new Set<number>()
  const pair = (field: number): boolean => {
    for (const near of neighbours(field)) {
      if (asked.has(near)) continue
      asked.add(near)
      if (partner[near] >= 0 && !pair(partner[near])) continue
      partner[near] = field
      return true
    }
    return false
  }

  let tents = 0
  for (let field = 0; field < h * w; field++) {
    const row = Math.floor(field / w)
    const column = field % w
    if (meadow[row][column] === "#") continue
    tents++
    asked = new Set()
    if ((row + column) % 2 === 0 && pair(field)) tents--
  }

  return String(tents)
}
