function solve(input: string) {
  const [[h, w], ...closed] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const walk = (row: number, column: number): number => {
    if (row > h || column > w || closed.some(([r, c]) => r === row && c === column)) return 0
    if (row === h && column === w) return 1
    return walk(row + 1, column) + walk(row, column + 1)
  }
  return walk(1, 1)
}
