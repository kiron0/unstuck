function solve(input: string) {
  const [n, ...horses] = input.trim().split(/\s+/).map(Number)
  if (n > 2000) throw new Error("Too many horses for this way")
  const apples = Array<number>(n).fill(1)
  for (let angry = true; angry; ) {
    angry = false
    for (let i = 0; i < n; i++) {
      for (const other of [i - 1, i + 1]) {
        if (other < 0 || other >= n || horses[i] <= horses[other] || apples[i] > apples[other]) continue
        apples[i]++
        angry = true
      }
    }
  }
  return apples.reduce((sum, count) => sum + count, 0)
}
