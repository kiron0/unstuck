function solve(input: string) {
  const [[n], ...stars] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 6) throw new Error("Too many orders for this way")
  const first = stars.slice(0, n)
  const second = stars.slice(n)
  const dot = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[0] - o[0]) + (a[1] - o[1]) * (b[1] - o[1])
  const cross = (o: number[], a: number[], b: number[]) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  let ways = 0
  function place(order: number[]) {
    if (order.length === n) {
      const image = order.map((i) => second[i])
      const same = first.every((a, i) =>
        first.every((b, j) => dot(first[0], a, b) === dot(image[0], image[i], image[j]) && cross(first[0], a, b) === cross(image[0], image[i], image[j])),
      )
      if (same) ways++
      return
    }
    for (let i = 0; i < n; i++) if (!order.includes(i)) place([...order, i])
  }
  place([])
  return ways
}
