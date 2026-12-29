function solve(input: string) {
  const [first, ...grid] = input.trim().split("\n")
  const [n, m] = first.split(" ").map(Number)

  const partner = Array<number>(m).fill(-1)
  const asked = Array<number>(m).fill(-1)
  let pipes = 0
  for (let start = 0; start < n; start++) {
    const place = (row: number): boolean => {
      for (let column = 0; column < m; column++) {
        if (grid[row][column] !== "#" || asked[column] === start) continue
        asked[column] = start
        if (partner[column] >= 0 && !place(partner[column])) continue
        partner[column] = row
        return true
      }
      return false
    }
    if (place(start)) pipes++
  }

  return pipes
}
