function solve(input: string) {
  const [[n], ...plates] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const size = n + 1

  function push(heap: number[], item: number) {
    let i = heap.push(item) - 1
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (heap[parent] <= item) break
      heap[i] = heap[parent]
      i = parent
    }
    heap[i] = item
  }

  function pop(heap: number[]) {
    const smallest = heap[0]
    const item = heap.pop()!
    if (heap.length === 0) return smallest
    let i = 0
    for (;;) {
      let child = 2 * i + 1
      if (child + 1 < heap.length && heap[child + 1] < heap[child]) child++
      if (child >= heap.length || heap[child] >= item) break
      heap[i] = heap[child]
      i = child
    }
    heap[i] = item
    return smallest
  }

  const line = Array.from({ length: n }, (_, i) => i + 1)
  const away: number[] = []
  const eaten = new Array<number>(n).fill(0)
  for (const [time, dumplings, pause] of plates) {
    while (away.length > 0 && Math.floor(away[0] / size) <= time) push(line, pop(away) % size)
    if (line.length === 0) continue
    const guest = pop(line)
    eaten[guest - 1] += dumplings
    push(away, (time + pause) * size + guest)
  }
  return eaten.join("\n")
}
