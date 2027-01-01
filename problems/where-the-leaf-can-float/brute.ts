function solve(input: string) {
  const [[n, m], ...streams] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * (n + m) > 5000000) throw new Error("Too many ponds for this way")
  const next: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of streams) next[a].push(b)
  return Array.from({ length: n }, (_, i) => {
    const seen = new Set([i + 1])
    for (const pond of seen) for (const lower of next[pond]) seen.add(lower)
    return seen.size
  }).join(" ")
}
