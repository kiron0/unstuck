function solve(input: string) {
  const [n, ...bells] = input.trim().split(/\s+/).map(Number)

  const best = Array.from({ length: n }, () => Array<number>(n).fill(0))
  for (let left = n - 3; left >= 0; left--) {
    for (let right = left + 2; right < n; right++) {
      const outer = bells[left] * bells[right]
      for (let last = left + 1; last < right; last++) {
        const total = best[left][last] + outer * bells[last] + best[last][right]
        if (total > best[left][right]) best[left][right] = total
      }
    }
  }

  return best[0][n - 1]
}
