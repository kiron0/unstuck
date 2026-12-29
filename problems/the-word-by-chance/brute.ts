function solve(input: string) {
  const [word, keys] = input.trim().split("\n")
  const [m, n] = [word.length, Number(keys)]
  if (n > 1200) throw new Error("Too many keys for this way")
  const MOD = 1000000007n
  const free = [1n]
  for (let i = 0; i < n; i++) free.push((free[i] * 26n) % MOD)
  const overlaps = Array.from({ length: m }, (_, i) => i).filter((move) => move && word.startsWith(word.slice(move)))
  const first = Array<bigint>(n + 1).fill(0n)
  let total = 0n
  let before = 0n
  for (let end = m; end <= n; end++) {
    before = (before * 26n + first[end - m]) % MOD
    let texts = free[end - m] - before
    for (const move of overlaps) texts -= first[end - move] ?? 0n
    first[end] = ((texts % MOD) + MOD) % MOD
    total += first[end] * free[n - end]
  }
  return total % MOD
}
