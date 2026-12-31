function push(heap: number[], value: number) {
  let i = heap.push(value) - 1
  while (i > 0 && heap[(i - 1) >> 1] > value) {
    heap[i] = heap[(i - 1) >> 1]
    i = (i - 1) >> 1
  }
  heap[i] = value
}

function pop(heap: number[]) {
  const value = heap.pop()!
  const size = heap.length
  if (size === 0) return
  let i = 0
  for (let child = 1; child < size; child = 2 * i + 1) {
    if (child + 1 < size && heap[child + 1] < heap[child]) child++
    if (heap[child] >= value) break
    heap[i] = heap[child]
    i = child
  }
  heap[i] = value
}

function solve(input: string) {
  const [[n], ...concerts] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  concerts.sort((p, q) => p[0] - q[0])

  const open: number[] = []
  let heard = 0
  let day = 0
  let next = 0
  while (next < n || open.length) {
    if (open.length === 0) day = Math.max(day, concerts[next][0])
    while (next < n && concerts[next][0] <= day) push(open, concerts[next++][1])
    while (open.length && open[0] < day) pop(open)
    if (open.length === 0) continue

    pop(open)
    heard++
    day++
  }

  return String(heard)
}
