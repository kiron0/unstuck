function solve(input: string) {
  const [n, k] = input.trim().split(" ").map(Number)
  if (k ** n <= 3000) {
    const seen = new Set<string>()
    for (let code = 0; code < k ** n; code++) {
      const row = Array.from({ length: n }, (_, i) => String.fromCharCode(200 + (Math.floor(code / k ** i) % k))).join("")
      let best = row
      for (let turn = 1; turn < n; turn++) {
        const turned = row.slice(turn) + row.slice(0, turn)
        if (turned < best) best = turned
      }
      seen.add(best)
    }
    return seen.size
  }
  if (n > 2500) throw new Error("Too many flowers for this way")
  const single = new Map<number, bigint>()
  let total = 0n
  for (let d = 1; d <= n; d++) {
    if (n % d) continue
    let count = BigInt(k) ** BigInt(d)
    for (const [e, before] of single) if (d % e === 0) count -= before
    single.set(d, count)
    total += count / BigInt(d)
  }
  return total % 1000000007n
}
