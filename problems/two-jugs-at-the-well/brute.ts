function solve(input: string) {
  const [a, b, c] = input.trim().split(" ").map(Number)
  if (a > 300 || b > 300) throw new Error("The jugs are too large for this way")
  const steps = new Map([["0 0", 0]])
  const list = [[0, 0]]
  for (const [x, y] of list) {
    const now = steps.get(`${x} ${y}`)!
    if (x === c || y === c) return String(now)
    const right = Math.min(x, b - y)
    const left = Math.min(y, a - x)
    const moves = [[a, y], [x, b], [0, y], [x, 0], [x - right, y + right], [x + left, y - left]]
    for (const [p, q] of moves) {
      if (steps.has(`${p} ${q}`)) continue
      steps.set(`${p} ${q}`, now + 1)
      list.push([p, q])
    }
  }
  return "-1"
}
