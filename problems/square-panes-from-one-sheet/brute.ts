function solve(input: string) {
  const [a, b] = input.trim().split(" ").map(Number)
  if (a * b > 600) throw new Error("The sheet is too large for this way")
  const known = new Map<string, number>()
  const cuts = (height: number, width: number): number => {
    if (height === width) return 0
    const key = `${height} ${width}`
    if (known.has(key)) return known.get(key)!
    const ways: number[] = []
    for (let cut = 1; cut < width; cut++) ways.push(1 + cuts(height, cut) + cuts(height, width - cut))
    for (let cut = 1; cut < height; cut++) ways.push(1 + cuts(cut, width) + cuts(height - cut, width))
    known.set(key, Math.min(...ways))
    return known.get(key)!
  }
  return String(cuts(a, b))
}
