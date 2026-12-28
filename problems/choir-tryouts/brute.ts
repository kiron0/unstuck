function solve(input: string) {
  const [, ...scores] = input.trim().split(/\s+/).map(Number)
  return scores
    .map((_, i) => {
      const best = scores.slice(0, i + 1).sort((a, b) => b - a)
      return best[Math.ceil(best.length / 3) - 1]
    })
    .join(" ")
}
