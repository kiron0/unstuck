function solve(input: string) {
  const [n, ...above] = input.trim().split(/\s+/).map(Number)

  const parts: number[][] = Array.from({ length: n + 1 }, () => [])
  const birds = Array<number>(n + 1).fill(1)
  const shapes = new Map<string, number>()
  const seen = new Set<number>()
  let largest = 0

  for (let bird = n; bird >= 1; bird--) {
    const key = parts[bird].sort((one, other) => one - other).join(" ")
    const shape = shapes.get(key) ?? shapes.size
    if (seen.has(shape)) largest = Math.max(largest, birds[bird])
    shapes.set(key, shape)
    seen.add(shape)

    if (bird === 1) break
    const top = above[bird - 2]
    parts[top].push(shape)
    birds[top] += birds[bird]
  }

  return `${shapes.size} ${largest}`
}
