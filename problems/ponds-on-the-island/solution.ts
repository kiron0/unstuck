function solve(input: string) {
  const [first, ...map] = input.trim().split("\n")
  const [h, w] = first.split(" ").map(Number)
  const seen = new Uint8Array(h * w)
  const open: number[] = []
  let ponds = 0
  let largest = 0

  const visit = (row: number, column: number) => {
    if (map[row]?.[column] !== "." || seen[row * w + column]) return
    seen[row * w + column] = 1
    open.push(row * w + column)
  }

  for (let start = 0; start < h * w; start++) {
    visit(Math.floor(start / w), start % w)
    if (!open.length) continue
    let inside = true
    let size = 0
    while (open.length) {
      const square = open.pop()!
      const row = Math.floor(square / w)
      const column = square % w
      size++
      if (row === 0 || row === h - 1 || column === 0 || column === w - 1) inside = false
      visit(row - 1, column)
      visit(row + 1, column)
      visit(row, column - 1)
      visit(row, column + 1)
    }
    if (inside) {
      ponds++
      largest = Math.max(largest, size)
    }
  }

  return `${ponds} ${largest}`
}
