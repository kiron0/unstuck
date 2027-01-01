function solve(input: string) {
  const [[h, w], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const last = Math.max(...rows.slice(0, 50).map((row) => Math.max(...row))) + h * w + 2
  if (h * w * last > 300000) throw new Error("Too many seconds for this way")
  let possible = rows.map((row) => row.map(() => false))
  possible[0][0] = true
  for (let second = 1; second <= last; second++) {
    const before = possible
    possible = rows.map((row, r) =>
      row.map((dry, c) => {
        if (dry > second) return false
        return Boolean(before[r - 1]?.[c] || before[r + 1]?.[c] || before[r][c - 1] || before[r][c + 1])
      }),
    )
    if (possible[h - 1][w - 1]) return second
  }
  return -1
}
