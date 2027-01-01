const shift = 131072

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
  const [[n, , limit], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, count] of paths) {
    near[a].push([b, count + 1])
    near[b].push([a, count + 1])
  }

  const steps = new Array<number>(n + 1).fill(Infinity)
  steps[1] = 0
  const heap = [1]
  while (heap.length > 0) {
    const key = pop(heap)
    const hut = key % shift
    const used = Math.floor(key / shift)
    if (used > steps[hut]) continue
    for (const [other, length] of near[hut]) {
      const now = used + length
      if (now > limit || now >= steps[other]) continue
      steps[other] = now
      push(heap, now * shift + other)
    }
  }

  const left = steps.map((used) => Math.max(0, limit - used))
  let reached = steps.filter((used) => used <= limit).length
  for (const [a, b, count] of paths) {
    reached += Math.min(count, left[a] + left[b])
  }

  return String(reached)
}
