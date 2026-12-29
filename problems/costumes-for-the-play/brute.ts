function solve(input: string) {
  const [[n, m], ...minutes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 12) throw new Error("Too many costumes for this way")
  let best = new Map([[0, 0]])
  for (let actor = 0; actor < n; actor++) {
    const next = new Map<number, number>()
    for (const [used, sum] of best) {
      for (let costume = 0; costume < m; costume++) {
        if (used & (1 << costume)) continue
        const set = used | (1 << costume)
        next.set(set, Math.min(next.get(set) ?? Infinity, sum + minutes[actor][costume]))
      }
    }
    best = next
  }
  return Math.min(...best.values())
}
