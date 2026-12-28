function solve(input: string) {
  const [prices, old, wanted] = input.trim().split("\n")
  const [add, remove, swap] = prices.split(" ").map(Number)

  let cost = Array.from({ length: wanted.length + 1 }, (_, j) => j * add)
  for (const bead of old) {
    const next = [cost[0] + remove]
    for (let j = 0; j < wanted.length; j++) {
      const keep = cost[j] + (bead === wanted[j] ? 0 : swap)
      next.push(Math.min(keep, cost[j + 1] + remove, next[j] + add))
    }
    cost = next
  }

  return cost[wanted.length]
}
