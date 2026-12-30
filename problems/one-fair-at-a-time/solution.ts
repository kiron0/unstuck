function solve(input: string) {
  const [[n, k, w], ...fairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  fairs.sort((one, other) => one[0] - other[0])

  const open: number[] = []
  let coins = w
  let next = 0
  for (let round = 0; round < k; round++) {
    while (next < n && fairs[next][0] <= coins) push(open, -fairs[next++][1])
    if (!open.length) break
    coins -= pop(open)
  }

  return coins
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
