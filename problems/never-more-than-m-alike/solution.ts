function solve(input: string) {
  const [[, m], lanterns] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const largest = lanterns.reduce((most, count) => Math.max(most, count), 0)
  const rest = lanterns.reduce((sum, count) => sum + count, 0) - largest
  return rest + Math.min(largest, m * (rest + 1))
}
