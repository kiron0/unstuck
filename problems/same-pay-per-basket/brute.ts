function solve(input: string) {
  const [[n, k], ...people] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1200) throw new Error("Too many people for this way")
  let best = Infinity
  for (const [baskets, wish] of people) {
    const ready = people.filter(([q, w]) => w * baskets <= wish * q).map(([q]) => q).sort((one, other) => one - other)
    if (ready.length < k) continue
    const total = ready.slice(0, k).reduce((sum, q) => sum + q, 0)
    best = Math.min(best, Math.floor((total * wish + baskets - 1) / baskets))
  }
  return best
}
