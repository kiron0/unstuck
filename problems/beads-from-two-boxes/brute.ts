function solve(input: string) {
  const [n, a, b] = input.trim().split(" ").map(BigInt)
  if (n > 100000n) throw new Error("The string is too long for this way")
  let strings = 1n
  for (let bead = 1n; bead <= n; bead++) strings = (strings * (bead % 2n ? a : b)) % 1000000007n
  return String(strings)
}
