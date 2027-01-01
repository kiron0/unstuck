function solve(input: string) {
  const [[, wanted], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const seen = new Set([0])
  let total = 0
  let pages = 0
  for (const metres of days) {
    total += metres
    if (seen.has(total - wanted)) {
      pages++
      seen.clear()
    }
    seen.add(total)
  }
  return pages
}
