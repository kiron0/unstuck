function solve(input: string) {
  const [n, price, ...stamps] = input.trim().split(/\s+/).map(Number)
  if (price <= 40) {
    const count = (kind: number, rest: number): number => {
      if (kind === n) return rest === 0 ? 1 : 0
      let sum = 0
      for (let used = 0; used <= rest; used += stamps[kind]) sum += count(kind + 1, rest - used)
      return sum
    }
    return count(0, price)
  }
  if (n * price > 100000) throw new Error("The price is too high for this way")
  let ways = Array<bigint>(price + 1).fill(0n)
  ways[0] = 1n
  for (const stamp of stamps) {
    ways = ways.map((_, sum) => {
      let total = 0n
      for (let used = 0; used <= sum; used += stamp) total += ways[sum - used]
      return total
    })
  }
  return ways[price] % 1000000007n
}
