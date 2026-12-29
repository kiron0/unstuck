function solve(input: string) {
  const [[n, q], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 1000000) throw new Error("Too many villages for this way")
  const roads: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [one, other, length] of lines.slice(0, n - 1)) {
    roads[one].push([other, length])
    roads[other].push([one, length])
  }
  const bakeries = new Set([1])
  const nearest = (village: number, before: number): number => {
    if (bakeries.has(village)) return 0
    let best = Infinity
    for (const [next, length] of roads[village]) {
      if (next !== before) best = Math.min(best, length + nearest(next, village))
    }
    return best
  }
  const answers: number[] = []
  for (const [kind, village] of lines.slice(n - 1)) {
    if (kind === 1) bakeries.add(village)
    else answers.push(nearest(village, 0))
  }
  return answers.join("\n")
}
