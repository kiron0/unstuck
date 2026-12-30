function solve(input: string) {
  const [[n], ...trees] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 300) throw new Error("Too many trees for this way")
  const places = new Set(trees.map(([x, y]) => `${2 * x},${2 * y}`))
  let found = 0
  let largest = 0
  trees.forEach(([a, b], i) => {
    for (const [c, d] of trees.slice(i + 1)) {
      const x = a + c
      const y = b + d
      const one = `${x + (d - b)},${y - (c - a)}`
      const other = `${x - (d - b)},${y + (c - a)}`
      if (!places.has(one) || !places.has(other)) continue
      found++
      largest = Math.max(largest, ((c - a) ** 2 + (d - b) ** 2) / 2)
    }
  })
  return `${found / 2} ${largest}`
}
