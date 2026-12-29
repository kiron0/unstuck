function solve(input: string) {
  const [n, ...names] = input.trim().split(/\s+/).map(Number)

  let leader = 0
  let lead = 0
  for (const name of names) {
    if (lead === 0) leader = name
    lead += name === leader ? 1 : -1
  }

  let votes = 0
  for (const name of names) if (name === leader) votes++
  return 2 * votes > n ? leader : 0
}
