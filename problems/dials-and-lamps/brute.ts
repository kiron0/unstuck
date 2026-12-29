function solve(input: string) {
  const [, ...machines] = input.trim().split("\n").map((line) => line.split(" ").map(BigInt))
  const power = (base: bigint, exponent: bigint): bigint => {
    if (exponent === 0n) return 1n
    const half = power((base * base) % 1000000007n, exponent / 2n)
    return exponent % 2n ? (half * base) % 1000000007n : half
  }
  return machines
    .map(([a, b, c]) => {
      if (c > 3000n) throw new Error("Too many dials for this way")
      let wirings = a
      for (let dial = 0n; dial < c; dial++) wirings = power(wirings, b)
      return wirings
    })
    .join("\n")
}
