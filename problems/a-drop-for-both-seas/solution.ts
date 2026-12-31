function solve(input: string) {
  const [[n, m], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const heights = rows.flat()

  const climb = (touches: (row: number, column: number) => boolean) => {
    const marks = new Uint8Array(n * m)
    const list: number[] = []
    for (let field = 0; field < n * m; field++) {
      if (!touches(Math.floor(field / m), field % m)) continue
      marks[field] = 1
      list.push(field)
    }
    for (const field of list) {
      const column = field % m
      const near = [field - m, field + m]
      if (column > 0) near.push(field - 1)
      if (column < m - 1) near.push(field + 1)
      for (const next of near) {
        if (next < 0 || next >= n * m) continue
        if (marks[next] || heights[next] < heights[field]) continue
        marks[next] = 1
        list.push(next)
      }
    }
    return marks
  }

  const north = climb((row, column) => row === 0 || column === 0)
  const south = climb((row, column) => row === n - 1 || column === m - 1)
  let count = 0
  let lowest = Infinity
  heights.forEach((height, field) => {
    if (!north[field] || !south[field]) return
    count++
    lowest = Math.min(lowest, height)
  })
  return `${count} ${lowest}`
}
