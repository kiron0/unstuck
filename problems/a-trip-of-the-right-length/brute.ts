function solve(input: string) {
  const [[n, shortest, longest], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many trips for this way")
  let best = -Infinity
  for (let first = 0; first < n; first++) {
    let sum = 0
    for (let length = 1; length <= longest && first + length <= n; length++) {
      sum += days[first + length - 1]
      if (length >= shortest) best = Math.max(best, sum)
    }
  }
  return best
}
