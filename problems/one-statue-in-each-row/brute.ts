function solve(input: string) {
  const [[h, w, n], ...areas] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (h > 5 || w > 5 || n > 6) throw new Error("Too many places for this way")
  function most(i: number, rows: number, columns: number): number {
    if (i === n) return 0
    let best = most(i + 1, rows, columns)
    const [a, b, c, d] = areas[i]
    for (let row = a; row <= c; row++) {
      for (let column = b; column <= d; column++) {
        if (rows & (1 << row) || columns & (1 << column)) continue
        best = Math.max(best, 1 + most(i + 1, rows | (1 << row), columns | (1 << column)))
      }
    }
    return best
  }
  return most(0, 0, 0)
}
