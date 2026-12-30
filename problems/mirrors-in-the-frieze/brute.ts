function solve(input: string) {
  const row = input.trim()
  if (row.length > 400) throw new Error("Too many tiles for this way")
  const places = new Map<string, number>()
  for (let start = 0; start < row.length; start++) {
    for (let end = start + 1; end <= row.length; end++) {
      const part = row.slice(start, end)
      if (part === [...part].reverse().join("")) places.set(part, (places.get(part) ?? 0) + 1)
    }
  }
  return `${places.size} ${Math.max(...[...places].map(([part, count]) => part.length * count))}`
}
