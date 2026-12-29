function solve(input: string) {
  const [, ...yard] = input.trim().split("\n")
  const free = new Set<string>()
  yard.forEach((row, r) => [...row].forEach((square, c) => square === "." && free.add(`${r} ${c}`)))
  if (free.size > 36) throw new Error("Too many squares for this way")
  const count = (): number => {
    if (!free.size) return 1
    const [r, c] = [...free][0].split(" ").map(Number)
    let total = 0
    for (const other of [`${r} ${c + 1}`, `${r + 1} ${c}`, `${r - 1} ${c}`, `${r} ${c - 1}`]) {
      if (!free.has(other)) continue
      const rest = [...free]
      free.delete(`${r} ${c}`)
      free.delete(other)
      total += count()
      free.clear()
      rest.forEach((square) => free.add(square))
    }
    return total
  }
  return count()
}
