function solve(input: string) {
  const [[n], beats] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many drums for this way")
  beats.sort((a, b) => a - b)
  const best: number[] = []
  beats.forEach((beat, i) => {
    best[i] = 1
    for (let j = 0; j < i; j++) if (beat % beats[j] === 0) best[i] = Math.max(best[i], best[j] + 1)
  })
  return Math.max(...best)
}
