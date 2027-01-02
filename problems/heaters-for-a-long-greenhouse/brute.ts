function solve(input: string) {
  const [[n], ranges] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many heaters for this way")
  const fewest = new Array<number>(n + 1).fill(Infinity)
  fewest[0] = 0
  for (let end = 1; end <= n; end++) {
    ranges.forEach((range, i) => {
      if (i + range < end || i - range >= end) return
      fewest[end] = Math.min(fewest[end], 1 + fewest[Math.max(0, i - range)])
    })
  }
  return fewest[n] === Infinity ? -1 : fewest[n]
}
