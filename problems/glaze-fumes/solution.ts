function solve(input: string) {
  const [n, k, ...glazes] = input.trim().split(/\s+/).map(Number)

  const pots = new Map<number, number>()
  for (const glaze of glazes) pots.set(glaze, (pots.get(glaze) ?? 0) + 1)

  let most = 0
  let shared = 0
  for (const amount of pots.values()) {
    if (amount > most) {
      most = amount
      shared = 0
    }
    if (amount === most) shared++
  }

  const hours = (most - 1) * (k + 1) + shared
  return Math.max(n, hours)
}
