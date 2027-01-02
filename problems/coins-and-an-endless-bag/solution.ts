function solve(input: string) {
  const [[h, w], ...board] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const sums = new Array<number>(h + w - 1).fill(0)
  board.forEach((row, y) => row.forEach((coins, x) => (sums[y + x] ^= coins)))
  const line = sums.findIndex((sum) => sum !== 0)
  if (line === -1) return 0
  const sum = sums[line]
  let starts = 0
  for (let y = 0; y < h; y++) {
    const coins = board[y][line - y] ?? 0
    if ((coins ^ sum) < coins) starts++
  }
  return starts
}
