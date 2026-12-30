function solve(input: string) {
  const [[n, m], ...heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 900) throw new Error("Too many fields for this way")
  let count = 0
  let lowest = Infinity
  for (let row = 0; row < n; row++) {
    for (let column = 0; column < m; column++) {
      const seen = new Set([`${row} ${column}`])
      let north = false
      let south = false
      for (const field of seen) {
        const [r, c] = field.split(" ").map(Number)
        north ||= r === 0 || c === 0
        south ||= r === n - 1 || c === m - 1
        for (const [a, b] of [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]]) {
          if (heights[a]?.[b] <= heights[r][c]) seen.add(`${a} ${b}`)
        }
      }
      if (!north || !south) continue
      count++
      lowest = Math.min(lowest, heights[row][column])
    }
  }
  return `${count} ${lowest}`
}
