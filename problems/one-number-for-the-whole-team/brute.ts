function solve(input: string) {
  const [[n, k], players] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * (k + 1) > 300000) throw new Error("Too many numbers for this way")
  const numbers = players.map(BigInt)
  let best = 0n
  for (let x = 0; x <= k; x++) {
    const sum = numbers.reduce((total, number) => total + (number ^ BigInt(x)), 0n)
    if (sum > best) best = sum
  }
  return best
}
