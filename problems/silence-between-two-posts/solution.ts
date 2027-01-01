function solve(input: string) {
  const [size, ...field] = input.trim().split("\n")
  const [h, w] = size.split(" ").map(Number)
  const place = (letter: string) => {
    const row = field.findIndex((line) => line.includes(letter))
    return [row, field[row].indexOf(letter)]
  }
  const [rowA, columnA] = place("A")
  const [rowB, columnB] = place("B")
  if (rowA === rowB || columnA === columnB) return -1

  const start = h + w
  const goal = start + 1
  const endless = h * w
  const room = Array.from({ length: goal + 1 }, () => new Int32Array(goal + 1))
  room[start][rowA] = room[start][h + columnA] = endless
  room[rowB][goal] = room[h + columnB][goal] = endless
  for (let row = 0; row < h; row++) {
    for (let column = 0; column < w; column++) {
      if (field[row][column] === "#") room[row][h + column] = room[h + column][row] = 1
    }
  }

  for (let ways = 0; ; ways++) {
    const from = new Int32Array(goal + 1).fill(-1)
    from[start] = start
    const queue = [start]
    for (const point of queue) {
      for (let next = 0; next <= goal; next++) {
        if (from[next] !== -1 || room[point][next] === 0) continue
        from[next] = point
        queue.push(next)
      }
    }
    if (from[goal] === -1) return ways
    for (let point = goal; point !== start; point = from[point]) {
      room[from[point]][point]--
      room[point][from[point]]++
    }
  }
}
