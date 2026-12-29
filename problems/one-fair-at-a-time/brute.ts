function solve(input: string) {
  const [[n, k, w], ...fairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 16) throw new Error("Too many fairs for this way")
  const reached = new Set([0])
  let best = w
  for (const plan of reached) {
    const taken = fairs.filter((_, i) => (plan >> i) & 1)
    const coins = taken.reduce((sum, [, profit]) => sum + profit, w)
    best = Math.max(best, coins)
    if (taken.length === k) continue
    fairs.forEach(([needed], i) => {
      if (needed <= coins) reached.add(plan | (1 << i))
    })
  }
  return best
}
