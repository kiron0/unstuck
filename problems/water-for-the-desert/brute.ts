function solve(input: string) {
  const [[n, m], ...map] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n + m > 14) throw new Error("Too many ways for this way")
  const walk = (i: number, j: number, water: number, lowest: number): number => {
    if (i === n || j === m) return -Infinity
    const now = water + map[i][j]
    const low = Math.min(lowest, now)
    if (i === n - 1 && j === m - 1) return low
    return Math.max(walk(i + 1, j, now, low), walk(i, j + 1, now, low))
  }
  return -Math.min(0, walk(0, 0, 0, 0)) + 0
}
