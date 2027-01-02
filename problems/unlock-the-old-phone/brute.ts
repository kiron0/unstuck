function solve(input: string) {
  const [lengths, ...rows] = input.trim().split("\n")
  const [a, b] = lengths.split(" ").map(Number)
  const dots = rows.flatMap((row, y) => [...row].flatMap((dot, x) => (dot === "." ? [[x, y]] : [])))
  if (dots.length > 7) throw new Error("Too many orders for this way")
  let orders: number[][][] = [[]]
  let patterns = 0
  for (let length = 1; length <= b; length++) {
    orders = orders.flatMap((order) => dots.filter((dot) => !order.includes(dot)).map((dot) => [...order, dot]))
    if (length < a) continue
    patterns += orders.filter((order) =>
      order.every(([x, y], i) => {
        if (i === 0) return true
        const [u, v] = order[i - 1]
        const middle = dots.find(([s, t]) => 2 * s === x + u && 2 * t === y + v)
        return !middle || order.slice(0, i).includes(middle)
      }),
    ).length
  }
  return patterns
}
