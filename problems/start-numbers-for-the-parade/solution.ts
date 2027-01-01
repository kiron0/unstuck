function solve(input: string) {
  const [[n], ...rules] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const before: number[][] = Array.from({ length: n + 1 }, () => [])
  const after = new Int32Array(n + 1)
  for (const [a, b] of rules) {
    before[b].push(a)
    after[a]++
  }

  const heap: number[] = []
  for (let group = 1; group <= n; group++) {
    if (after[group] === 0) push(heap, group)
  }

  const numbers = new Int32Array(n + 1)
  for (let number = n; number > 0; number--) {
    const group = pop(heap)
    numbers[group] = number
    for (const other of before[group]) {
      after[other]--
      if (after[other] === 0) push(heap, other)
    }
  }

  return numbers.subarray(1).join(" ")
}

function push(heap: number[], group: number) {
  let i = heap.length
  heap.push(group)
  while (i > 0) {
    const parent = (i - 1) >> 1
    if (heap[parent] > group) break
    heap[i] = heap[parent]
    i = parent
  }
  heap[i] = group
}

function pop(heap: number[]) {
  const top = heap[0]
  const group = heap.pop()!
  const length = heap.length
  if (length === 0) return top
  let i = 0
  while (i * 2 + 1 < length) {
    let child = i * 2 + 1
    if (child + 1 < length && heap[child + 1] > heap[child]) child++
    if (heap[child] < group) break
    heap[i] = heap[child]
    i = child
  }
  heap[i] = group
  return top
}
