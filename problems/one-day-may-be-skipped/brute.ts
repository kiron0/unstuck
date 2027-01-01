function solve(input: string) {
  const [[n], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many stretches for this way")
  let best = -Infinity
  for (let first = 0; first < n; first++) {
    let sum = 0
    let worst = Infinity
    for (let last = first; last < n; last++) {
      sum += days[last]
      worst = Math.min(worst, days[last])
      best = Math.max(best, sum)
      if (last > first) best = Math.max(best, sum - worst)
    }
  }
  return best
}
