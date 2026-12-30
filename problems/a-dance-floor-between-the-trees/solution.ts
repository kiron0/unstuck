function solve(input: string) {
  const [, ...trees] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const name = (x: number, y: number) => x * 20000 + y
  const places = new Set(trees.map(([x, y]) => name(x, y)))
  let squares = 0
  let largest = 0

  for (const [x, y] of trees) {
    for (const [right, top] of trees) {
      const dx = right - x
      const dy = top - y
      if (dx <= 0 || dy < 0) continue
      if (!places.has(name(x - dy, y + dx)) || !places.has(name(right - dy, top + dx))) continue
      squares++
      largest = Math.max(largest, dx * dx + dy * dy)
    }
  }

  return `${squares} ${largest}`
}
