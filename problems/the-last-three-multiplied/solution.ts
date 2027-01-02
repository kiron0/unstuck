function solve(input: string) {
  const [[n, k], row] = input.trim().split("\n").map((line) => line.split(" ").map(BigInt))
  if (n <= 3n) return row[Number(n) - 1]
  const prime = 1000000007n
  const order = prime - 1n

  const multiply = (a: bigint[][], b: bigint[][]) => a.map((line) => b[0].map((_, j) => line.reduce((sum, value, i) => sum + value * b[i][j], 0n) % order))

  let jump = [
    [1n, 0n, 0n, 0n],
    [0n, 1n, 0n, 0n],
    [0n, 0n, 1n, 0n],
    [0n, 0n, 0n, 1n],
  ]
  let step = [
    [1n, 1n, 1n, 1n],
    [1n, 0n, 0n, 0n],
    [0n, 1n, 0n, 0n],
    [0n, 0n, 0n, 1n],
  ]
  for (let steps = n - 3n; steps > 0n; steps /= 2n) {
    if (steps % 2n === 1n) jump = multiply(jump, step)
    step = multiply(step, step)
  }

  function power(base: bigint, exponent: bigint) {
    let result = 1n
    for (let square = base; exponent > 0n; exponent /= 2n) {
      if (exponent % 2n === 1n) result = (result * square) % prime
      square = (square * square) % prime
    }
    return result
  }

  return [row[2], row[1], row[0], k].reduce((product, base, i) => (product * power(base, jump[0][i])) % prime, 1n)
}
