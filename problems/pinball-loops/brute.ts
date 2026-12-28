function solve(input: string) {
  const [[n], ...lanes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const best = (steps: number) => {
    let now = new Map([[1, 0]])
    let highest = -Infinity
    for (let step = 0; step < steps; step++) {
      const next = new Map<number, number>()
      for (const [a, b, points] of lanes) {
        const score = now.get(a)
        if (score !== undefined) next.set(b, Math.max(next.get(b) ?? -Infinity, score + points))
      }
      highest = Math.max(highest, next.get(n) ?? -Infinity)
      now = next
    }
    return highest
  }
  const short = best(n)
  return best(60 * n) > short ? "endless" : short
}
