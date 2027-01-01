function solve(input: string) {
  const [[n, k], guests, ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 50 || k > 7) throw new Error("Too many orders for this way")
  const away = Array.from({ length: n + 1 }, (_, a) => Array.from({ length: n + 1 }, (_, b) => (a === b ? 0 : Infinity)))
  for (const [a, b, length] of paths) away[a][b] = away[b][a] = length
  for (let m = 1; m <= n; m++) {
    for (let a = 1; a <= n; a++) {
      for (let b = 1; b <= n; b++) away[a][b] = Math.min(away[a][b], away[a][m] + away[m][b])
    }
  }
  const walk = (hut: number, open: number[]): number => {
    if (open.length === 0) return 0
    return Math.min(...open.map((next) => away[hut][next] + walk(next, open.filter((other) => other !== next))))
  }
  return String(walk(1, guests))
}
