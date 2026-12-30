function solve(input: string) {
  const [a, n, m] = input.trim().split(" ").map(BigInt)
  if (n > 100000n) throw new Error("Too many rounds for this way")
  let total = 0n
  let sticks = 1n
  for (let round = 0n; round < n; round++) {
    total += sticks
    sticks = (sticks * a) % m
  }
  return String(total % m)
}
