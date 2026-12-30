function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n")
  const [r, c] = size.split(" ").map(Number)
  const open = rows.map((row) => [...row].map((sign) => sign === "#"))

  const collect = (row: number, column: number) => {
    const cells = [[row, column]]
    open[row][column] = false
    for (const [y, x] of cells) {
      for (const [down, right] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (!open[y + down]?.[x + right]) continue
        open[y + down][x + right] = false
        cells.push([y + down, x + right])
      }
    }
    return cells
  }

  const nameOf = (cells: number[][]) => {
    let best = ""
    for (let turn = 0; turn < 8; turn++) {
      cells = cells.map(([y, x]) => (turn === 4 ? [y, -x] : [x, -y]))
      let top = Infinity
      let left = Infinity
      for (const [y, x] of cells) {
        top = Math.min(top, y)
        left = Math.min(left, x)
      }
      const name = Int32Array.from(cells, ([y, x]) => (y - top) * (r + c) + x - left).sort().join(" ")
      if (!turn || name < best) best = name
    }
    return best
  }

  const counts = new Map<string, number>()
  for (let row = 0; row < r; row++) {
    for (let column = 0; column < c; column++) {
      if (!open[row][column]) continue
      const name = nameOf(collect(row, column))
      counts.set(name, (counts.get(name) ?? 0) + 1)
    }
  }

  let most = 0
  for (const count of counts.values()) most = Math.max(most, count)
  return `${counts.size} ${most}`
}
