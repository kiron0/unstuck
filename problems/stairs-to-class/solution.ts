function solve(input: string) {
  const MOD = 1000000007n
  const n = BigInt(input)
  const first = [1n, 1n, 2n, 4n, 7n]
  if (n < 5n) return first[Number(n)]

  const multiply = (a: bigint[][], b: bigint[][]) =>
    a.map((row) => b[0].map((_, j) => row.reduce((sum, value, k) => sum + value * b[k][j], 0n) % MOD))

  let step: bigint[][] = [
    [1n, 1n, 0n, 1n, 1n],
    [1n, 0n, 0n, 0n, 0n],
    [0n, 1n, 0n, 0n, 0n],
    [0n, 0n, 1n, 0n, 0n],
    [0n, 0n, 0n, 1n, 0n],
  ]
  let power: bigint[][] = step.map((row, i) => row.map((_, j) => (i === j ? 1n : 0n)))
  for (let left = n - 4n; left > 0n; left /= 2n) {
    if (left % 2n) power = multiply(power, step)
    step = multiply(step, step)
  }

  return power[0].reduce((sum, value, i) => sum + value * first[4 - i], 0n) % MOD
}
