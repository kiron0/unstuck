function solve(input: string) {
  const [n, g, ...lengths] = input.trim().split(/\s+/).map(Number)
  if (n > 2000) throw new Error("Too many ribbons for this way")
  const divisor = (one: number, other: number): number => (other ? divisor(other, one % other) : one)
  let pairs = 0
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (divisor(lengths[i], lengths[j]) === g) pairs++
  return pairs
}
