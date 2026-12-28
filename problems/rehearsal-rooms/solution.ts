function solve(input: string) {
  const [n, ...times] = input.trim().split(/\s+/).map(Number)
  const bands = Array.from({ length: n }, (_, i) => i)
  bands.sort((one, other) => times[2 * one] - times[2 * other] || one - other)

  const size = n + 1
  const busy: number[] = []
  const free: number[] = []
  const room = Array<number>(n)
  let rooms = 0
  for (const band of bands) {
    const [from, to] = [times[2 * band], times[2 * band + 1]]
    while (busy.length && Math.floor(busy[0] / size) < from) push(free, pop(busy) % size)
    room[band] = free.length ? pop(free) : ++rooms
    push(busy, to * size + room[band])
  }

  return room.join(" ")
}

function push(heap: number[], value: number) {
  let at = heap.length
  while (at > 0) {
    const parent = (at - 1) >> 1
    if (heap[parent] <= value) break
    heap[at] = heap[parent]
    at = parent
  }
  heap[at] = value
}

function pop(heap: number[]) {
  const top = heap[0]
  const value = heap.pop()!
  let at = 0
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1
    if (heap[child + 1] < heap[child]) child++
    if (heap[child] >= value) break
    heap[at] = heap[child]
    at = child
  }
  if (heap.length) heap[at] = value
  return top
}
