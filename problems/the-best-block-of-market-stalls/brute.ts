function solve(input: string) {
  const [[n, m], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * m > 64) throw new Error("Too many places for this way")
  const found: number[][] = []
  for (let top = 0; top < n; top++) {
    for (let bottom = top + 1; bottom <= n; bottom++) {
      for (let left = 0; left < m; left++) {
        for (let right = left + 1; right <= m; right++) {
          const block = rows.slice(top, bottom).flatMap((row) => row.slice(left, right))
          found.push([block.reduce((sum, value) => sum + value, 0), block.length])
        }
      }
    }
  }
  return found.sort((one, other) => other[0] - one[0] || one[1] - other[1])[0].join(" ")
}
