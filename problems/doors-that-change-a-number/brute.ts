function solve(input: string) {
  const [n, ...doors] = input.trim().split(/\s+/).map(Number)
  if (n > 1000) throw new Error("Too many doors for this way")
  let record = -Infinity
  for (let first = 0; first < n; first++) {
    let points = 1
    for (let last = first; last < n; last++) {
      points *= doors[last]
      record = Math.max(record, points)
    }
  }
  return `${record}`
}
