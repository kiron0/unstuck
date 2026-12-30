function solve(input: string) {
  const [n, ...robots] = input.trim().split(/\s+/).map(Number)
  if (n > 1500) throw new Error("Too many robots for this way")
  const gcd = (one: number, other: number): number => (other ? gcd(other, one % other) : one)
  const seen = new Set<number>()
  const sizes: number[] = []
  for (let i = 0; i < n; i++) {
    if (seen.has(i)) continue
    const group = [i]
    seen.add(i)
    for (const robot of group) {
      for (let other = 0; other < n; other++) {
        if (seen.has(other) || gcd(robots[robot], robots[other]) === 1) continue
        seen.add(other)
        group.push(other)
      }
    }
    sizes.push(group.length)
  }
  return `${sizes.length} ${Math.max(...sizes)}`
}
