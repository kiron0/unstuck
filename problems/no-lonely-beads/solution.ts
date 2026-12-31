function solve(input: string) {
  const [numbers, beads] = input.trim().split("\n")
  const k = Number(numbers.split(" ")[1])

  const longest = (part: string): number => {
    const counts = new Map<string, number>()
    for (const bead of part) counts.set(bead, (counts.get(bead) ?? 0) + 1)

    const rare = [...counts.keys()].find((bead) => counts.get(bead)! < k)
    if (rare === undefined) return part.length
    return part.split(rare).reduce((best, piece) => Math.max(best, longest(piece)), 0)
  }

  return String(longest(beads))
}
