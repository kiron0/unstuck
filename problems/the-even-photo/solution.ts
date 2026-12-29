function solve(input: string) {
  const [[k], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const groups = lines.map(([, ...heights]) => heights)

  const heap: number[] = []
  const sent = Array<number>(k).fill(0)
  let tallest = 0
  const send = (group: number) => {
    const height = groups[group][sent[group]++]
    push(heap, height * k + group)
    tallest = Math.max(tallest, height)
  }
  for (let group = 0; group < k; group++) send(group)

  let [from, to] = [-Infinity, Infinity]
  for (;;) {
    const top = pop(heap)
    const group = top % k
    const shortest = (top - group) / k
    if (tallest - shortest < to - from) [from, to] = [shortest, tallest]
    if (sent[group] === groups[group].length) break
    send(group)
  }

  return `${from} ${to}`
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
