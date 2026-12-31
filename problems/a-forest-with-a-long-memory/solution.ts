const MOD = 1000003

function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [size, year] = first.split(" ")
  const [factors, years] = lines.map((line) => line.split(" ").map(Number))
  const k = Number(size)
  const rule = [...factors].reverse()
  let mix = new Float64Array(k)
  mix[0] = 1

  for (const digit of (BigInt(year) - 1n).toString(2)) {
    const square = new Float64Array(2 * k - 1)
    for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) square[i + j] += mix[i] * mix[j]
    for (let high = 2 * k - 2; high >= k; high--) {
      const amount = square[high] % MOD
      for (let i = 0; i < k; i++) square[high - k + i] += amount * rule[i]
    }
    mix = square.slice(0, k).map((value) => value % MOD)
    if (digit === "0") continue
    const amount = mix[k - 1]
    mix = mix.map((_, i) => ((i ? mix[i - 1] : 0) + amount * rule[i]) % MOD)
  }

  return years.reduce((sum, count, i) => (sum + mix[i] * count) % MOD, 0)
}
