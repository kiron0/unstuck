function solve(input: string) {
  const prime = 1000000007n
  const length = BigInt(input.trim())
  if (length <= 2n) return length

  const multiply = (a: bigint[][], b: bigint[][]) => a.map((row) => b[0].map((_, j) => row.reduce((sum, value, k) => sum + value * b[k][j], 0n) % prime))

  const step = [[2n, 0n, 1n], [1n, 0n, 0n], [0n, 1n, 0n]]
  let ways = [[2n], [1n], [1n]]
  let power = step
  for (let steps = length - 2n; steps > 0n; steps /= 2n) {
    if (steps % 2n === 1n) ways = multiply(power, ways)
    power = multiply(power, power)
  }
  return ways[0][0]
}
