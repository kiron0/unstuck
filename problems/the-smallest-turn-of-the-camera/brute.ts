function solve(input: string) {
  const [[n], ...towers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many towers for this way")
  let best: number[] = []
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) {
      const dot = towers[a][0] * towers[b][0] + towers[a][1] * towers[b][1]
      const long = (towers[a][0] ** 2 + towers[a][1] ** 2) * (towers[b][0] ** 2 + towers[b][1] ** 2)
      if (best.length > 0) {
        const mine = BigInt(Math.sign(dot)) * BigInt(dot) ** 2n * BigInt(best[1])
        const old = BigInt(Math.sign(best[0])) * BigInt(best[0]) ** 2n * BigInt(long)
        if (mine <= old) continue
      }
      best = [dot, long, a + 1, b + 1]
    }
  }
  return `${best[2]} ${best[3]}`
}
