function solve(input: string) {
  const [[n, k], wishes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let total = 0
  for (let i = 0; i < n; i++) {
    total += Math.min(wishes[i], i < k ? wishes[k - 1] : wishes[k - 1] - 1)
  }

  return String(total)
}
