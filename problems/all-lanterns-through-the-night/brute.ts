function solve(input: string) {
  const [[n], batteries] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (batteries.reduce((sum, battery) => sum + battery, 0) > 3000) throw new Error("Too many minutes for this way")
  const left = [...batteries]
  for (let minutes = 0; ; minutes++) {
    left.sort((a, b) => b - a)
    if (left[n - 1] === 0) return minutes
    for (let i = 0; i < n; i++) left[i]--
  }
}
