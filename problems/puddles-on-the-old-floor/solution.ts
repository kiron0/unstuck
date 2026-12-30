function solve(input: string) {
  const [n, m, ...heights] = input.trim().split(/\s+/).map(Number)
  const cells = n * m
  const seen = Array<boolean>(cells).fill(false)
  const open: number[] = []
  for (let i = 0; i < cells; i++) {
    const row = Math.floor(i / m)
    if (row > 0 && row < n - 1 && i % m > 0 && i % m < m - 1) continue
    seen[i] = true
    push(open, heights[i] * cells + i)
  }

  let water = 0
  while (open.length) {
    const item = pop(open)
    const at = item % cells
    const level = Math.floor(item / cells)
    for (const next of [at - m, at + m, at % m ? at - 1 : -1, (at + 1) % m ? at + 1 : -1]) {
      if (next < 0 || next >= cells || seen[next]) continue
      seen[next] = true
      water += Math.max(0, level - heights[next])
      push(open, Math.max(level, heights[next]) * cells + next)
    }
  }

  return water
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
