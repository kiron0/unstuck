function solve(input: string) {
  const [[n], days, ...changes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return changes
    .map(([day, value]) => {
      days[day - 1] = value
      let best = -Infinity
      for (let start = 0; start < n; start++) {
        let sum = 0
        for (let end = start; end < n; end++) {
          sum += days[end]
          best = Math.max(best, sum)
        }
      }
      return best
    })
    .join("\n")
}
