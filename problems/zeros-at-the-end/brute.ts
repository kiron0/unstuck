function solve(input: string) {
  const [n, b] = input.trim().split(" ").map(Number)
  if (n > 300) throw new Error("Too many numbers for this way")
  let product = 1n
  for (let i = 1; i <= n; i++) product *= BigInt(i)
  let zeros = 0
  while (product % BigInt(b) === 0n) {
    product /= BigInt(b)
    zeros++
  }
  return zeros
}
