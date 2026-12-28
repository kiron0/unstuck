function solve(input: string) {
  const [n, ...ring] = input.trim().split(/\s+/).map(Number)
  const piles = [...ring, ...ring]

  const upTo = [0]
  for (const pile of piles) upTo.push(upTo.at(-1)! + pile)

  const best = piles.map(() => Array<number>(2 * n + 1).fill(0))
  for (let length = 2; length <= n; length++) {
    for (let start = 0; start + length <= 2 * n; start++) {
      const end = start + length
      let cheapest = Infinity
      for (let cut = start + 1; cut < end; cut++) {
        cheapest = Math.min(cheapest, best[start][cut] + best[cut][end])
      }
      best[start][end] = cheapest + upTo[end] - upTo[start]
    }
  }

  return Math.min(...ring.map((_, start) => best[start][start + n]))
}
