function solve(input: string) {
  const [n, limit, ...things] = input.trim().split(/\s+/).map(Number)
  const top = 500 * n

  const lightest = Array<number>(top + 1).fill(Infinity)
  lightest[0] = 0
  for (let i = 0; i < 2 * n; i += 2) {
    for (let joy = top; joy >= things[i + 1]; joy--) {
      lightest[joy] = Math.min(lightest[joy], lightest[joy - things[i + 1]] + things[i])
    }
  }

  return lightest.findLastIndex((weight) => weight <= limit)
}
