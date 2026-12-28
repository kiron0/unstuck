function solve(input: string) {
  const [n, k, ...days] = input.trim().split(/\s+/).map(Number)

  const seen = new Map<number, number>([[0, 1]])
  let lead = 0
  let stretches = 0
  for (const day of days) {
    lead += day - k
    const before = seen.get(lead) ?? 0
    stretches += before
    seen.set(lead, before + 1)
  }

  return stretches
}
