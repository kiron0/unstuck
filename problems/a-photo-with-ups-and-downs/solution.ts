const mod = 1000000007

function solve(input: string) {
  const [, plan] = input.trim().split("\n")

  let ways = [1]
  for (const letter of plan) {
    const size = ways.length
    const totals = [0]
    for (const count of ways) totals.push((totals[totals.length - 1] + count) % mod)

    ways = Array.from({ length: size + 1 }, (_, rank) => {
      if (letter === "U") return totals[rank]
      return (totals[size] - totals[rank] + mod) % mod
    })
  }

  return String(ways.reduce((sum, count) => (sum + count) % mod, 0))
}
