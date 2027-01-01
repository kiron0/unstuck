function solve(input: string) {
  const [, [left, low, right, high], ...lamps] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let useful = 0
  for (const [x, y, radius] of lamps) {
    const nearX = Math.min(Math.max(x, left), right)
    const nearY = Math.min(Math.max(y, low), high)
    if ((x - nearX) ** 2 + (y - nearY) ** 2 <= radius ** 2) useful++
  }

  return String(useful)
}
