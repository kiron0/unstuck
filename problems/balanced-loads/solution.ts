function solve(input: string) {
  const [n, k, ...tilts] = input.trim().split(/\s+/).map(Number)

  const seen = new Map<number, number>()
  let pairs = 0
  for (const tilt of tilts) {
    const r = ((tilt % k) + k) % k
    pairs += seen.get((k - r) % k) ?? 0
    seen.set(r, (seen.get(r) ?? 0) + 1)
  }

  return pairs
}
