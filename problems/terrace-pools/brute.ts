function solve(input: string) {
  const [, ...heights] = input.trim().split(/\s+/).map(Number)
  const depths = heights.map((height, i) => Math.min(Math.max(...heights.slice(0, i + 1)), Math.max(...heights.slice(i))) - height)
  return `${depths.reduce((sum, depth) => sum + depth, 0)} ${Math.max(...depths)}`
}
