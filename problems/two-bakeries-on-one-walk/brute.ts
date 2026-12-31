function solve(input: string) {
  const [[n], cakes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("The street is too long for this way")
  let best = -n
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) best = Math.max(best, cakes[i] + cakes[j] - (j - i))
  }
  return String(best)
}
