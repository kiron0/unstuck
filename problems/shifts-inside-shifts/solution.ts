function solve(input: string) {
  const [[n], ...shifts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const starts = shifts.map(([start]) => start)
  const ends = shifts.map(([, end]) => end)

  const place = new Map([...new Set(ends)].sort((one, other) => one - other).map((end, i) => [end, i + 1]))
  const order = [...starts.keys()]
  order.sort((one, other) => starts[other] - starts[one] || ends[one] - ends[other])

  const tree = new Int32Array(n + 1)
  const inside = Array<number>(n)
  for (const shift of order) {
    const end = place.get(ends[shift])!
    let count = 0
    for (let at = end; at > 0; at -= at & -at) count += tree[at]
    for (let at = end; at <= n; at += at & -at) tree[at]++
    inside[shift] = count
  }

  return inside.join(" ")
}
