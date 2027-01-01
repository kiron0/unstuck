function solve(input: string) {
  const [[n, m], ...notes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 10000000) throw new Error("Too many keys for this way")
  const group = Array.from({ length: n + 1 }, (_, key) => key)
  for (const [kind, a, b] of notes) {
    if (kind === 2) continue
    const old = group[a]
    for (let key = 1; key <= n; key++) if (group[key] === old) group[key] = group[b]
  }
  return String(notes.filter(([kind, a, b]) => kind === 2 && group[a] === group[b]).length)
}
