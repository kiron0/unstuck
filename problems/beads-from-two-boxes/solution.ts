const mod = 1000000007n

function power(base: bigint, exponent: bigint) {
  let result = 1n
  while (exponent > 0n) {
    if (exponent % 2n === 1n) result = (result * base) % mod
    base = (base * base) % mod
    exponent /= 2n
  }
  return result
}

function solve(input: string) {
  const [n, a, b] = input.trim().split(" ").map(BigInt)

  const fromFirst = (n + 1n) / 2n
  const fromSecond = n / 2n

  return String((power(a, fromFirst) * power(b, fromSecond)) % mod)
}
