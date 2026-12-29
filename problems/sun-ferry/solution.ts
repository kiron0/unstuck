function solve(input: string) {
  const [n, ...data] = input.trim().split(/\s+/).map(Number)

  let start = 1
  let charge = 0
  let total = 0
  for (let i = 0; i < n; i++) {
    const change = data[i] - data[n + i]
    total += change
    charge += change
    if (charge < 0) {
      start = i + 2
      charge = 0
    }
  }

  return total < 0 ? -1 : start
}
