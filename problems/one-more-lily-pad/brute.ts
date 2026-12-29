function solve(input: string) {
  const [first, ...pond] = input.trim().split("\n")
  const [rows, columns] = first.split(" ").map(Number)
  if (rows * columns > 1700) throw new Error("Too many squares for this way")
  const measure = (r: number, c: number) => {
    const seen = new Set([r * 1000 + c])
    for (const square of seen) {
      const [row, column] = [Math.floor(square / 1000), square % 1000]
      for (const [nr, nc] of [[row - 1, column], [row + 1, column], [row, column - 1], [row, column + 1]]) {
        if (pond[nr]?.[nc] === "o") seen.add(nr * 1000 + nc)
      }
    }
    return seen.size
  }
  const totals: number[] = []
  pond.forEach((line, r) => [...line].forEach((kind, c) => kind === "." && totals.push(measure(r, c))))
  if (!totals.length) return `${rows * columns} 0`
  const best = Math.max(...totals)
  return `${best} ${totals.filter((total) => total === best).length}`
}
