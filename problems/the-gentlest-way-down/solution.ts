const STEP = 2 ** 18

function solve(input: string) {
  const [size, ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const width = size[1]
  const heights = rows.flat()
  const goal = heights.length - 1

  const neighbours = (place: number) => {
    const list: number[] = []
    if (place % width > 0) list.push(place - 1)
    if (place % width < width - 1) list.push(place + 1)
    if (place >= width) list.push(place - width)
    if (place + width <= goal) list.push(place + width)
    return list
  }

  const best = Array<number>(heights.length).fill(Infinity)
  best[0] = 0
  const heap = [0]
  while (heap.length) {
    const entry = pop(heap)
    const place = entry % STEP
    const steepest = Math.floor(entry / STEP)
    if (steepest > best[place]) continue
    for (const next of neighbours(place)) {
      const worst = Math.max(steepest, Math.abs(heights[next] - heights[place]))
      if (worst >= best[next]) continue
      best[next] = worst
      push(heap, worst * STEP + next)
    }
  }

  const steps = Array<number>(heights.length).fill(-1)
  steps[0] = 0
  const queue = [0]
  for (const place of queue) {
    for (const next of neighbours(place)) {
      if (steps[next] >= 0 || Math.abs(heights[next] - heights[place]) > best[goal]) continue
      steps[next] = steps[place] + 1
      queue.push(next)
    }
  }

  return `${best[goal]} ${steps[goal]}`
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
