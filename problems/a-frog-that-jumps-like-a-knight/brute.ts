function solve(input: string) {
  const [[n, k], [r, c]] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (k > 6) throw new Error("Too many jumps for this way")
  const jump = (row: number, column: number, left: number): number => {
    if (row < 1 || row > n || column < 1 || column > n) return 0
    if (left === 0) return 1
    let ways = 0
    for (const down of [-2, -1, 1, 2]) {
      for (const right of [-2, -1, 1, 2]) {
        if (Math.abs(down) !== Math.abs(right)) ways += jump(row + down, column + right, left - 1)
      }
    }
    return ways
  }
  return String(jump(r, c, k) % 1000000007)
}
