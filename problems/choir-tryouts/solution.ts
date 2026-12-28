function solve(input: string) {
  const [n, ...scores] = input.trim().split(/\s+/).map(Number)

  const inside: number[] = []
  const outside: number[] = []
  const lowest = scores.map((score, i) => {
    push(inside, score)
    push(outside, -pop(inside))
    if (inside.length < Math.ceil((i + 1) / 3)) push(inside, -pop(outside))
    return inside[0]
  })

  return lowest.join(" ")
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
