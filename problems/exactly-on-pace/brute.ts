function solve(input: string) {
  const [n, k, ...days] = input.trim().split(/\s+/).map(Number)
  let stretches = 0
  for (let start = 0; start < n; start++) {
    let sum = 0
    for (let end = start; end < n; end++) {
      sum += days[end]
      if (sum === k * (end - start + 1)) stretches++
    }
  }
  return stretches
}
