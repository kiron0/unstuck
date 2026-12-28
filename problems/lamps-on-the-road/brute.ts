function solve(input: string) {
  const [n, k, ...houses] = input.trim().split(/\s+/).map(Number)
  houses.sort((a, b) => a - b)
  const width = Array.from({ length: k + 1 }, () => Array<number>(n + 1).fill(Infinity))
  for (let lamps = 0; lamps <= k; lamps++) width[lamps][0] = 0
  for (let lamps = 1; lamps <= k; lamps++) {
    for (let end = 1; end <= n; end++) {
      for (let start = 0; start < end; start++) {
        const span = Math.max(width[lamps - 1][start], houses[end - 1] - houses[start])
        width[lamps][end] = Math.min(width[lamps][end], span)
      }
    }
  }
  return Math.ceil(width[k][n] / 2)
}
