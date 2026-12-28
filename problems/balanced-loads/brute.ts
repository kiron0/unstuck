function solve(input: string) {
  const [n, k, ...tilts] = input.trim().split(/\s+/).map(Number)
  let pairs = 0
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (Math.abs(tilts[i] + tilts[j]) % k === 0) pairs++
    }
  }
  return pairs
}
