function solve(input: string) {
  const [, piles] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (piles.reduce((sum, size) => sum + size, 0) > 32) throw new Error("Too many shells for this way")
  const known = new Map<string, boolean>()
  const splits = (all: number[]) =>
    all.flatMap((size, i) => {
      const next: number[][] = []
      for (let part = 1; part < size - part; part++) next.push([...all.slice(0, i), part, size - part, ...all.slice(i + 1)])
      return next
    })
  const wins = (all: number[]): boolean => {
    const key = all.filter((size) => size > 2).sort((a, b) => a - b)
    const name = key.join(" ")
    if (!known.has(name)) known.set(name, splits(key).some((next) => !wins(next)))
    return known.get(name)!
  }
  return String(splits(piles).filter((next) => !wins(next)).length)
}
