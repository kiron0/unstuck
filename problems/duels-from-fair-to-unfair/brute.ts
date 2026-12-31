function solve(input: string) {
  const [[n, k], strengths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many rowers for this way")
  const differences: number[] = []
  for (let a = 0; a < n; a++) {
    for (let b = a + 1; b < n; b++) differences.push(Math.abs(strengths[a] - strengths[b]))
  }
  return String(differences.sort((a, b) => a - b)[k - 1])
}
