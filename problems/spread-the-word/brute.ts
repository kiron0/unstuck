function solve(input: string) {
  const [[n], costs, ...arrows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let best = Infinity
  for (let plan = 1; plan < 1 << n; plan++) {
    let knows = plan
    for (let round = 0; round < n; round++) {
      for (const [a, b] of arrows) if ((knows >> (a - 1)) & 1) knows |= 1 << (b - 1)
    }
    if (knows !== (1 << n) - 1) continue
    best = Math.min(best, costs.reduce((sum, cost, i) => ((plan >> i) & 1 ? sum + cost : sum), 0))
  }
  return best
}
