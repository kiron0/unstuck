function solve(input: string) {
  const [n, a, b, m] = input.trim().split(" ").map(BigInt)
  if (n > 2000n) throw new Error("Too many tickets for this way")
  let line = ""
  for (let i = 0n; i < n; i++) line += String(a + i * b)
  return BigInt(line) % m
}
