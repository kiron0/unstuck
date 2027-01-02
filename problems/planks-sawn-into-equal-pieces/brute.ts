function solve(input: string) {
  const planks = input.trim().split("\n")[1].split(" ").map(Number)
  if (planks.length > 300) throw new Error("Too many planks for this way")
  const common = (a: number, b: number): number => (b === 0 ? a : common(b, a % b))
  const results = new Set<number>()
  for (const plank of planks) {
    for (const result of [...results]) results.add(common(plank, result))
    results.add(plank)
  }
  return results.size
}
