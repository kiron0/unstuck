function solve(input: string) {
  const [[m, k, start], ...machines] = input.trim().split("\n").map((line) => line.split(" ").map(BigInt))
  if (m * k > 300000n) throw new Error("Too many rounds for this way")
  let value = start
  for (let round = 0n; round < k; round++) {
    for (const [a, b] of machines) value = (a * value + b) % 1000000007n
  }
  return value
}
