function solve(input: string) {
  const [, k, ...prices] = input.trim().split(/\s+/).map(Number)

  const empty = Array<number>(k + 1).fill(0)
  const full = Array<number>(k + 1).fill(-Infinity)
  for (const price of prices) {
    for (let deal = 1; deal <= k; deal++) {
      empty[deal] = Math.max(empty[deal], full[deal] + price)
      full[deal] = Math.max(full[deal], empty[deal - 1] - price)
    }
  }

  return empty[k]
}
