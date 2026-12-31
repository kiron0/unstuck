function solve(input: string) {
  const [[n, tickets, energy], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1000) throw new Error("The trail is too long for this way")
  let reached = 1
  for (let goal = 2; goal <= n; goal++) {
    const climbs: number[] = []
    for (let i = 1; i < goal; i++) if (heights[i] > heights[i - 1]) climbs.push(heights[i] - heights[i - 1])
    climbs.sort((a, b) => b - a)
    if (climbs.slice(tickets).reduce((sum, climb) => sum + climb, 0) <= energy) reached = goal
  }
  return String(reached)
}
