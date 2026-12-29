function solve(input: string) {
  const [first, ...grid] = input.trim().split("\n")
  const [n, m] = first.split(" ").map(Number)
  if (n > 12) throw new Error("Too many rows for this way")
  let best = n
  for (let set = 0; set < 2 ** n; set++) {
    const left = grid.filter((_, row) => !((set >> row) & 1))
    let pipes = n - left.length
    for (let column = 0; column < m; column++) if (left.some((row) => row[column] === "#")) pipes++
    best = Math.min(best, pipes)
  }
  return best
}
