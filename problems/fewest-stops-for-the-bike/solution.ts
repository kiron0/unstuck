function push(heap: number[], value: number) {
  let at = heap.length
  while (at > 0) {
    const parent = (at - 1) >> 1
    if (heap[parent] >= value) break
    heap[at] = heap[parent]
    at = parent
  }
  heap[at] = value
}

function pop(heap: number[]) {
  const top = heap[0]
  const value = heap.pop()!
  if (heap.length === 0) return top

  let at = 0
  while (2 * at + 1 < heap.length) {
    let child = 2 * at + 1
    if (child + 1 < heap.length && heap[child + 1] > heap[child]) child++
    if (heap[child] <= value) break
    heap[at] = heap[child]
    at = child
  }
  heap[at] = value
  return top
}

function solve(input: string) {
  const [[, road, start], ...cafes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const heap: number[] = []
  let range = start
  let at = 0
  let stops = 0
  while (range < road) {
    while (at < cafes.length && cafes[at][0] <= range) push(heap, cafes[at++][1])
    if (heap.length === 0) return "-1"
    range += pop(heap)
    stops++
  }

  return String(stops)
}
