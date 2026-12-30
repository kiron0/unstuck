function solve(input: string) {
  const [n, b] = input.trim().split(" ").map(Number)

  const count = (prime: number) => {
    let factors = 0
    for (let rest = Math.floor(n / prime); rest; rest = Math.floor(rest / prime)) factors += rest
    return factors
  }

  let zeros = Infinity
  let base = b
  for (let prime = 2; base > 1; prime++) {
    if (prime * prime > base) prime = base
    let times = 0
    while (base % prime === 0) {
      base /= prime
      times++
    }
    if (!times) continue
    zeros = Math.min(zeros, Math.floor(count(prime) / times))
  }
  return zeros
}
