function solve(input: string) {
  const [[n], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const leaving: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [from, ...line] of lines) leaving[from].push(line)

  const departure = (now: number, first: number, period: number) => {
    if (now <= first) return first
    if (!period) return Infinity
    return first + Math.ceil((now - first) / period) * period
  }

  const best = new Array<number>(n + 1).fill(Infinity)
  const heap: number[] = []
  const reach = (town: number, time: number) => {
    if (time >= best[town]) return
    best[town] = time
    push(heap, time * (n + 1) + town)
  }

  reach(1, 0)
  while (heap.length) {
    const top = pop(heap)
    const town = top % (n + 1)
    const now = (top - town) / (n + 1)
    if (now > best[town]) continue
    for (const [next, first, period, ride] of leaving[town]) reach(next, departure(now, first, period) + ride)
  }

  return best.slice(1).map((time) => (time === Infinity ? -1 : time)).join(" ")
}

function push(heap: number[], value: number) {
  let at = heap.length
  while (at) {
    const above = (at - 1) >> 1
    if (heap[above] <= value) break
    heap[at] = heap[above]
    at = above
  }
  heap[at] = value
}

function pop(heap: number[]) {
  const top = heap[0]
  const value = heap.pop()!
  let at = 0
  while (2 * at + 1 < heap.length) {
    let below = 2 * at + 1
    if (heap[below + 1] < heap[below]) below++
    if (heap[below] >= value) break
    heap[at] = heap[below]
    at = below
  }
  if (heap.length) heap[at] = value
  return top
}
