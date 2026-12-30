function solve(input: string) {
  const [n, ...boots] = input.trim().split(/\s+/)
  if (Number(n) > 8) throw new Error("Too many boots for this way")
  const goal = [...boots].sort().join("")
  let round = new Set([boots.join("")])
  const seen = new Set(round)
  for (let swaps = 0; ; swaps++) {
    if (round.has(goal)) return swaps
    const next = new Set<string>()
    for (const row of round) {
      for (let i = 0; i < row.length; i++) {
        for (let j = i + 1; j < row.length; j++) {
          const moved = row.slice(0, i) + row[j] + row.slice(i + 1, j) + row[i] + row.slice(j + 1)
          if (!seen.has(moved)) next.add(moved)
          seen.add(moved)
        }
      }
    }
    round = next
  }
}
