function solve(input: string) {
  const [n, c, ...heights] = input.trim().split(/\s+/).map(Number)
  if (n > 3000) throw new Error("Too many camps for this way")
  const cost = [0]
  for (let i = 1; i < n; i++) {
    cost[i] = Infinity
    for (let j = 0; j < i; j++) cost[i] = Math.min(cost[i], cost[j] + (heights[i] - heights[j]) ** 2 + c)
  }
  return cost[n - 1]
}
