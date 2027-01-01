function push(heap: number[], value: number) {
  let i = heap.push(value) - 1
  while (i > 0 && heap[(i - 1) >> 1] < value) {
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
    if (child + 1 < size && heap[child + 1] > heap[child]) child++
    if (heap[child] <= value) break
    heap[i] = heap[child]
    i = child
  }
  heap[i] = value
  return top
}

function solve(input: string) {
  const [, strengths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const heap: number[] = []
  for (const strength of strengths) push(heap, strength)

  let fights = 0
  while (heap.length > 1) {
    const first = pop(heap)
    const second = pop(heap)
    fights++
    if (first > second) push(heap, first - second)
  }

  return `${heap[0] ?? 0} ${fights}`
}
