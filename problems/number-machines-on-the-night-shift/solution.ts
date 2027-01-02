function solve(input: string) {
  const [[, k, start], ...machines] = input.trim().split("\n").map((line) => line.split(" ").map(BigInt))
  const mod = 1000000007n
  let factor = 1n
  let shift = 0n
  for (const [a, b] of machines) {
    shift = (shift * a + b) % mod
    factor = (factor * a) % mod
  }
  let value = start
  for (let rounds = k; rounds > 0n; rounds /= 2n) {
    if (rounds % 2n === 1n) value = (value * factor + shift) % mod
    shift = (shift * factor + shift) % mod
    factor = (factor * factor) % mod
  }
  return value
}
