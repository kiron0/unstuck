function solve(input: string) {
  const [n, ...names] = input.trim().split(/\s+/).map(Number)
  const votes = new Map<number, number>()
  for (const name of names) votes.set(name, (votes.get(name) ?? 0) + 1)
  for (const [name, count] of votes) if (count > n / 2) return name
  return 0
}
