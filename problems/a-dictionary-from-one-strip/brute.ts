function solve(input: string) {
  const [strip, place] = input.trim().split("\n")
  if (strip.length > 200) throw new Error("Too many letters for this way")
  const pieces = new Set<string>()
  for (let start = 0; start < strip.length; start++) {
    for (let end = start + 1; end <= strip.length; end++) pieces.add(strip.slice(start, end))
  }
  return [...pieces].sort()[Number(place) - 1] ?? "-"
}
