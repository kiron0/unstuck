function solve(input: string) {
  const [a, b] = input.trim().split("\n").map(BigInt)
  return String(a * b)
}
