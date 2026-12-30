function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n")
  const [r, c] = size.split(" ").map(Number)
  if (r * c > 1000) throw new Error("The quilt is too large for this way")
  const free = new Set<string>()
  rows.forEach((row, y) => [...row].forEach((sign, x) => sign === "#" && free.add(`${y},${x}`)))
  const groups: { patch: number[][]; count: number }[] = []
  const forms = [[1, 0, 0, 1], [1, 0, 0, -1], [-1, 0, 0, 1], [-1, 0, 0, -1], [0, 1, 1, 0], [0, 1, -1, 0], [0, -1, 1, 0], [0, -1, -1, 0]]
  const same = (one: number[][], other: number[][]) =>
    one.length === other.length &&
    forms.some(([a, b, d, e]) => {
      const turned = one.map(([y, x]) => [a * y + b * x, d * y + e * x])
      return other.some(([y, x]) => {
        const spots = new Set(turned.map(([p, q]) => `${p - turned[0][0] + y},${q - turned[0][1] + x}`))
        return other.every(([p, q]) => spots.has(`${p},${q}`))
      })
    })
  for (const start of free) {
    const patch: number[][] = []
    const visit = (y: number, x: number) => {
      if (!free.delete(`${y},${x}`)) return
      patch.push([y, x])
      visit(y + 1, x)
      visit(y - 1, x)
      visit(y, x + 1)
      visit(y, x - 1)
    }
    const [y, x] = start.split(",").map(Number)
    visit(y, x)
    const group = groups.find((known) => same(known.patch, patch))
    if (group) group.count++
    else groups.push({ patch, count: 1 })
  }
  return `${groups.length} ${Math.max(...groups.map(({ count }) => count))}`
}
