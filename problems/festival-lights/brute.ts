function solve(input: string) {
  const [n, k, ...colour] = input.trim().split(/\s+/).map(Number)
  for (let length = k; length <= n; length++) {
    for (let start = 0; start + length <= n; start++) {
      if (new Set(colour.slice(start, start + length)).size === k) return length
    }
  }
  return -1
}
