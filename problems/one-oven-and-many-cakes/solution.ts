function push(heap: number[], key: number) {
  let at = heap.length
  while (at > 0) {
    const parent = (at - 1) >> 1
    if (heap[parent] <= key) break
    heap[at] = heap[parent]
    at = parent
  }
  heap[at] = key
}

function pop(heap: number[]) {
  const top = heap[0]
  const key = heap.pop()!
  if (heap.length === 0) return top

  let at = 0
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1
    if (child + 1 < heap.length && heap[child + 1] < heap[child]) child++
    if (heap[child] >= key) break
    heap[at] = heap[child]
    at = child
  }
  heap[at] = key
  return top
}

function solve(input: string) {
  const [[n], ...cakes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const orders = cakes.map(([start, minutes], i) => ({ start, key: minutes * 1000000 + i + 1 }))
  orders.sort((a, b) => a.start - b.start)

  const heap: number[] = []
  const baked: number[] = []
  let clock = 0
  let next = 0
  while (baked.length < n) {
    if (heap.length === 0) clock = Math.max(clock, orders[next].start)
    while (next < n && orders[next].start <= clock) push(heap, orders[next++].key)

    const key = pop(heap)
    baked.push(key % 1000000)
    clock += Math.floor(key / 1000000)
  }

  return baked.join(" ")
}
