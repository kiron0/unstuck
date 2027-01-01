function solve(input: string) {
  const row = input.trim()
  if (row.length > 600) throw new Error("Too many stretches for this way")
  let longest = 0
  for (let start = 0; start < row.length; start++) {
    const counts = new Map<string, number>()
    for (let end = start; end < row.length; end++) {
      counts.set(row[end], (counts.get(row[end]) ?? 0) + 1)
      const single = [...counts.values()].filter((count) => count % 2 === 1).length
      if (single <= 1) longest = Math.max(longest, end - start + 1)
    }
  }
  return longest
}
