function solve(input: string) {
  const [[n], sides] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 60) throw new Error("Too many squares for this way")
  const shorten = (above: bigint, below: bigint) => {
    let [a, b] = [above, below]
    while (b) [a, b] = [b, a % b]
    return [above / a, below / a]
  }
  const values = Array.from({ length: n + 1 }, () => [0n, 1n])
  for (let square = n - 1; square > 0; square--) {
    const most = sides[square - 1]
    let sum = [BigInt(most + 1), 1n]
    for (let step = 1; step <= most; step++) {
      const [above, below] = values[square + step]
      sum = shorten(sum[0] * below + above * sum[1], sum[1] * below)
    }
    values[square] = shorten(sum[0], sum[1] * BigInt(most))
  }
  const mod = 1000000007n
  const [above, below] = values[1]
  let result = above % mod
  let base = below % mod
  for (let left = mod - 2n; left; left /= 2n) {
    if (left % 2n) result = (result * base) % mod
    base = (base * base) % mod
  }
  return result
}
