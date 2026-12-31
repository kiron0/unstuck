function solve(input: string) {
  const [[n, m, k], dishes, sweets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  dishes.sort((a, b) => a - b)
  sweets.sort((a, b) => a - b)
  const heap: number[][] = []
  const prices: number[] = []

  const push = (entry: number[]) => {
    let i = heap.push(entry) - 1
    while (i && heap[(i - 1) >> 1][0] > entry[0]) {
      heap[i] = heap[(i - 1) >> 1]
      i = (i - 1) >> 1
    }
    heap[i] = entry
  }
  const pop = () => {
    const top = heap[0]
    const entry = heap.pop()!
    if (!heap.length) return top
    let i = 0
    for (let child = 1; child < heap.length; child = 2 * i + 1) {
      if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++
      if (heap[child][0] >= entry[0]) break
      heap[i] = heap[child]
      i = child
    }
    heap[i] = entry
    return top
  }

  push([dishes[0] + sweets[0], 0, 0])
  while (prices.length < k) {
    const [price, dish, sweet] = pop()
    prices.push(price)
    if (sweet + 1 < m) push([dishes[dish] + sweets[sweet + 1], dish, sweet + 1])
    if (!sweet && dish + 1 < n) push([dishes[dish + 1] + sweets[sweet], dish + 1, sweet])
  }

  return prices.join(" ")
}
