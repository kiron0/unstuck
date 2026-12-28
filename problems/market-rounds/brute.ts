function solve(input: string) {
  const [[n, w], ...stalls] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const starts = stalls.map(([, close]) => close - w)
  let best = n
  for (let plan = 0; plan < 2 ** n; plan++) {
    const chosen = starts.filter((_, i) => (plan >> i) & 1)
    const fine = stalls.every(([open, close]) => chosen.some((start) => open <= start && start + w <= close))
    if (fine) best = Math.min(best, chosen.length)
  }
  return best
}
