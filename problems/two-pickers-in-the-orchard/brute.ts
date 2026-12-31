function solve(input: string) {
  const [[r, c], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (r > 6) throw new Error("Too many rows for this way")
  const walk = (row: number, a: number, b: number): number => {
    if (a < 0 || b < 0 || a >= c || b >= c) return -Infinity
    const here = [...new Set([a, b])].reduce((sum, column) => sum + rows[row][column], 0)
    if (row === r - 1) return here
    const steps = [-1, 0, 1]
    return here + Math.max(...steps.flatMap((i) => steps.map((j) => walk(row + 1, a + i, b + j))))
  }
  return walk(0, 0, c - 1)
}
