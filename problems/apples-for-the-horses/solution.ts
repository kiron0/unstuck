function solve(input: string) {
  const [n, ...horses] = input.trim().split(/\s+/).map(Number)

  const apples = Array<number>(n).fill(1)
  for (let i = 1; i < n; i++) {
    if (horses[i] > horses[i - 1]) apples[i] = apples[i - 1] + 1
  }
  for (let i = n - 2; i >= 0; i--) {
    if (horses[i] > horses[i + 1]) apples[i] = Math.max(apples[i], apples[i + 1] + 1)
  }

  return apples.reduce((sum, count) => sum + count, 0)
}
