function solve(input: string) {
  const [[n], piles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1000) throw new Error("Too many piles for this way")
  const goals = piles.map((pile, i) => pile - i)
  const heights = [...new Set(goals)].sort((one, other) => one - other)
  let costs = heights.map(() => 0)
  for (const goal of goals) {
    let best = Infinity
    costs = heights.map((height, i) => {
      best = Math.min(best, costs[i])
      return best + Math.abs(height - goal)
    })
  }
  return Math.min(...costs)
}
