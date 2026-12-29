function solve(input: string) {
  const [first, ...field] = input.trim().split("\n")
  const [n, m, k] = first.split(" ").map(Number)

  const side = Array<number>(m).fill(0)
  let blankets = 0
  for (let i = 0; i < n; i++) {
    let left = 0
    let diagonal = 0
    for (let j = 0; j < m; j++) {
      const above = side[j]
      side[j] = field[i][j] === "." ? 1 + Math.min(side[j], left, diagonal) : 0
      if (side[j] >= k) blankets += side[j] - k + 1
      left = side[j]
      diagonal = above
    }
  }

  return blankets
}
