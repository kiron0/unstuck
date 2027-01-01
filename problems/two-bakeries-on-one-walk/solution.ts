function solve(input: string) {
  const [[n], cakes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let best = -Infinity
  let left = cakes[0]
  for (let i = 1; i < n; i++) {
    best = Math.max(best, left + cakes[i] - i)
    left = Math.max(left, cakes[i] + i)
  }

  return String(best)
}
