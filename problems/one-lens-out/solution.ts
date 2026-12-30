function solve(input: string) {
  const [n, ...lenses] = input.trim().split(/\s+/).map(Number)
  const MOD = 1_000_000

  const answer: number[] = []
  let left = 1
  for (const lens of lenses) {
    answer.push(left)
    left = (left * lens) % MOD
  }

  let right = 1
  for (let i = n - 1; i >= 0; i--) {
    answer[i] = (answer[i] * right) % MOD
    right = (right * lenses[i]) % MOD
  }

  return answer.join(" ")
}
