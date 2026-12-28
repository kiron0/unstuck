function solve(input: string) {
  const [first, ...field] = input.trim().split("\n")
  const [n, m, k] = first.split(" ").map(Number)
  if (n * m > 5000) throw new Error("Too many cells for this way")
  let blankets = 0
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      for (let side = k; i + side <= n && j + side <= m; side++) {
        const rows = field.slice(i, i + side)
        if (rows.every((row) => !row.slice(j, j + side).includes("#"))) blankets++
      }
    }
  }
  return blankets
}
