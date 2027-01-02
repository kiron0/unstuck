function solve(input: string) {
  const [[n, budget], power, hourly] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("Too many rows for this way")
  let best = 0
  for (let first = 0; first < n; first++) {
    let generator = 0
    let sum = 0
    for (let last = first; last < n; last++) {
      generator = Math.max(generator, power[last])
      sum += hourly[last]
      const trucks = last - first + 1
      if (generator + trucks * sum <= budget) best = Math.max(best, trucks)
    }
  }
  return best
}
