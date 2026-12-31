function solve(input: string) {
  const [[n, x, y], ...bands] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 70) throw new Error("Too many bands for this way")
  let best = Array.from({ length: x + 1 }, () => new Array<number>(y + 1).fill(-Infinity))
  best[0][0] = 0
  for (const [a, b, c] of bands) {
    best = best.map((row, i) => row.map((total, j) =>
      Math.max(total + c, i ? best[i - 1][j] + a : -Infinity, j ? row[j - 1] + b : -Infinity)))
  }
  return String(best[x][y])
}
