function solve(input: string) {
  const [[n], ...poles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many poles for this way")
  let best = 0
  for (const [a, b] of poles) {
    for (const [c, d] of poles) best = Math.max(best, (a - c) ** 2 + (b - d) ** 2)
  }
  return best
}
