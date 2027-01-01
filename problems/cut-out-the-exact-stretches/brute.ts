function solve(input: string) {
  const [[n, wanted], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many stretches for this way")
  const best = [0]
  for (let end = 1; end <= n; end++) {
    best[end] = best[end - 1]
    let sum = 0
    for (let start = end - 1; start >= 0; start--) {
      sum += days[start]
      if (sum === wanted) best[end] = Math.max(best[end], best[start] + 1)
    }
  }
  return best[n]
}
