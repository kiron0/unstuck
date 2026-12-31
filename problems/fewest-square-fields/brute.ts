function solve(input: string) {
  const [, ...farms] = input.trim().split("\n").map(Number)
  const most = Math.max(...farms)
  if (most > 30000) throw new Error("Too much land for this way")
  const fewest = [0]
  for (let area = 1; area <= most; area++) {
    fewest[area] = area
    for (let side = 1; side * side <= area; side++) fewest[area] = Math.min(fewest[area], fewest[area - side * side] + 1)
  }
  return farms.map((area) => fewest[area]).join("\n")
}
