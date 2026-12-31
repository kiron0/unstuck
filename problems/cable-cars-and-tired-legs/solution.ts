function push(heap: number[], value: number) {
  let i = heap.push(value) - 1
  while (i > 0 && heap[(i - 1) >> 1] > value) {
    heap[i] = heap[(i - 1) >> 1]
    i = (i - 1) >> 1
  }
  heap[i] = value
}

function pop(heap: number[]) {
  const top = heap[0]
  const value = heap.pop()!
  const size = heap.length
  if (size === 0) return top
  let i = 0
  for (let child = 1; child < size; child = 2 * i + 1) {
    if (child + 1 < size && heap[child + 1] < heap[child]) child++
    if (heap[child] >= value) break
    heap[i] = heap[child]
    i = child
  }
  heap[i] = value
  return top
}

function solve(input: string) {
  const [[n, tickets, start], heights] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  let energy = start
  const rides: number[] = []
  for (let i = 1; i < n; i++) {
    const climb = heights[i] - heights[i - 1]
    if (climb <= 0) continue

    push(rides, climb)
    if (rides.length <= tickets) continue
    const onFoot = pop(rides)
    energy -= onFoot
    if (energy < 0) return String(i)
  }

  return String(n)
}
