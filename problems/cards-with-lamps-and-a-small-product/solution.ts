function solve(input: string) {
  const p = BigInt(input.trim())
  const mod = 1000000007n
  const top = 2n ** p - 1n
  let pairs = 2n ** (p - 1n) - 1n
  let result = top % mod
  for (let power = (top - 1n) % mod; pairs > 0n; pairs /= 2n) {
    if (pairs % 2n === 1n) result = (result * power) % mod
    power = (power * power) % mod
  }
  return result
}
