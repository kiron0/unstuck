function solve(input: string) {
  const [a, n, m] = input.trim().split(" ")
  const growth = BigInt(a)
  const box = BigInt(m)

  let total = 0n
  let power = 1n
  for (const digit of BigInt(n).toString(2)) {
    total = (total * (1n + power)) % box
    power = (power * power) % box
    if (digit === "1") {
      total = (total * growth + 1n) % box
      power = (power * growth) % box
    }
  }

  return String(total)
}
