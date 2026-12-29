function solve(input: string) {
  const [n, x, ...weights] = input.trim().split(/\s+/).map(Number)
  if (n > 300) throw new Error("Too many parcels for this way")
  const totals: number[] = []
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      for (let k = 0; k < j; k++) totals.push(weights[i] + weights[j] + weights[k])
    }
  }
  return totals.reduce((best, total) => {
    const change = Math.abs(total - x) - Math.abs(best - x)
    return change < 0 || (change === 0 && total < best) ? total : best
  })
}
