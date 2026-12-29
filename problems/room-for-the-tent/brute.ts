function solve(input: string) {
  const [size, ...park] = input.trim().split("\n")
  const [n, m] = size.split(" ").map(Number)
  if (n * m > 2500) throw new Error("Too many squares for this way")
  let most = 0
  for (let top = 0; top < n; top++) {
    const free = Array<boolean>(m).fill(true)
    for (let bottom = top; bottom < n; bottom++) {
      let width = 0
      for (let col = 0; col < m; col++) {
        if (park[bottom][col] === "#") free[col] = false
        width = free[col] ? width + 1 : 0
        most = Math.max(most, width * (bottom - top + 1))
      }
    }
  }
  return most
}
