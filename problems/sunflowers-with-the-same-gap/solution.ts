function solve(input: string) {
  const [[, gap], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const seen = new Map<number, number>()
  let pairs = 0
  for (const height of heights) {
    pairs += seen.get(height - gap) ?? 0
    if (gap > 0) pairs += seen.get(height + gap) ?? 0
    seen.set(height, (seen.get(height) ?? 0) + 1)
  }

  return String(pairs)
}
