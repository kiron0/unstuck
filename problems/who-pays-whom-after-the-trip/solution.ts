function solve(input: string) {
  const [[n], ...notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const balance = new Array<number>(n).fill(0)
  for (const [a, b, coins] of notes) {
    balance[a - 1] += coins
    balance[b - 1] -= coins
  }

  function settle(friend: number): number {
    if (friend === n) return 0
    const open = balance[friend]
    if (open === 0) return settle(friend + 1)
    const exact = balance.indexOf(-open, friend + 1)
    const tried = new Set<number>()
    let best = Infinity
    for (let other = friend + 1; other < n; other++) {
      const before = balance[other]
      if (before * open >= 0 || tried.has(before)) continue
      if (exact !== -1 && other !== exact) continue
      tried.add(before)
      balance[other] += open
      best = Math.min(best, 1 + settle(friend + 1))
      balance[other] = before
    }
    return best
  }

  return settle(0)
}
