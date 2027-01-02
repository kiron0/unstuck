function solve(input: string) {
  const [[n, k], planks] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many pairs for this way")
  const packs = BigInt(k)
  const sides = planks.map(BigInt)
  let ways = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      if ((sides[i] * sides[j]) % packs === 0n) ways++
    }
  }
  return ways
}
