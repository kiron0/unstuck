function solve(input: string) {
  const [numbers, beads] = input.trim().split("\n")
  const [n, k] = numbers.split(" ").map(Number)
  if (n > 1200) throw new Error("Too many beads for this way")
  let best = 0
  for (let start = 0; start < n; start++) {
    const counts = new Map<string, number>()
    for (let end = start; end < n; end++) {
      counts.set(beads[end], (counts.get(beads[end]) ?? 0) + 1)
      if ([...counts.values()].every((count) => count >= k)) best = Math.max(best, end - start + 1)
    }
  }
  return String(best)
}
