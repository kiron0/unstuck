function solve(input: string) {
  const [[n], prices, ...jobs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 14) throw new Error("Too many jobs for this way")
  let best = 0
  for (let set = 1; set < 1 << n; set++) {
    const taken = jobs.filter((_, job) => set & (1 << job))
    const tools = new Set(taken.flatMap(([, , ...needed]) => needed))
    const pay = taken.reduce((sum, [money]) => sum + money, 0)
    best = Math.max(best, [...tools].reduce((sum, tool) => sum - prices[tool - 1], pay))
  }
  return best
}
