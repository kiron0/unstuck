function solve(input: string) {
  const [[n, m], ...bridges] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (m > 14) throw new Error("Too many bridges for this way")
  let ways = 0
  for (let set = 0; set < 1 << m; set++) {
    const chosen = bridges.filter((_, i) => (set >> i) & 1)
    if (chosen.length !== n - 1) continue
    const reached = new Set([1])
    for (let round = 0; round < n; round++) {
      for (const [a, b] of chosen) {
        if (reached.has(a)) reached.add(b)
        if (reached.has(b)) reached.add(a)
      }
    }
    if (reached.size === n) ways++
  }
  return String(ways)
}
