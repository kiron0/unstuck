function solve(input: string) {
  const [[n, k], ...tunnels] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const away = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === j ? 0 : Infinity)))
  for (const [a, b] of tunnels) away[a][b] = away[b][a] = 1
  for (let via = 1; via <= n; via++) {
    for (let a = 1; a <= n; a++) {
      for (let b = 1; b <= n; b++) away[a][b] = Math.min(away[a][b], away[a][via] + away[via][b])
    }
  }
  return away.flat().filter((distance) => distance === k).length / 2
}
