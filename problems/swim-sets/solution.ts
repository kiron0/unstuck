function solve(input: string) {
  const MOD = 1000000007
  const [n, k, d] = input.trim().split(" ").map(Number)

  const count = (most: number) => {
    const plans = [1]
    for (let lengths = 1; lengths <= n; lengths++) {
      let sum = 0
      for (let last = 1; last <= Math.min(most, lengths); last++) sum += plans[lengths - last]
      plans.push(sum % MOD)
    }
    return plans[n]
  }

  return (count(k) - count(d - 1) + MOD) % MOD
}
