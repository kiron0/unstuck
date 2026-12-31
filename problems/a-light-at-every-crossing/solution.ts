function solve(input: string) {
  const [, ...streets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const [add, ask, remove] = [0, 1, 2]
  const events: number[][] = []
  for (const [x1, y1, x2, y2] of streets) {
    const [west, east] = x1 < x2 ? [x1, x2] : [x2, x1]
    const [south, north] = y1 < y2 ? [y1, y2] : [y2, y1]
    if (west === east) {
      events.push([3 * west + 1, ask, south, north])
      continue
    }
    events.push([3 * west, add, south, 0])
    events.push([3 * east + 2, remove, south, 0])
  }
  events.sort(([one], [other]) => one - other)

  const top = 1000001
  const tree = new Int32Array(top + 1)
  const change = (height: number, by: number) => {
    for (let i = height + 1; i <= top; i += i & -i) tree[i] += by
  }
  const upTo = (height: number) => {
    let sum = 0
    for (let i = height + 1; i > 0; i -= i & -i) sum += tree[i]
    return sum
  }

  let crossings = 0
  for (const [, kind, low, high] of events) {
    if (kind === ask) crossings += upTo(high) - upTo(low - 1)
    else change(low, kind === add ? 1 : -1)
  }
  return crossings
}
