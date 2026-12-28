function solve(input: string) {
  const [, ...ring] = input.trim().split(/\s+/).map(Number)
  const push = (piles: number[]): number => {
    if (piles.length === 1) return 0
    return Math.min(
      ...piles.map((pile, i) => {
        const size = pile + piles[(i + 1) % piles.length]
        const others = i + 1 < piles.length ? [...piles.slice(0, i), size, ...piles.slice(i + 2)] : [...piles.slice(1, -1), size]
        return size + push(others)
      }),
    )
  }
  return push(ring)
}
