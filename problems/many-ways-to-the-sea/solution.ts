function solve(input: string) {
  const [n, m, k, ...data] = input.trim().split(/\s+/).map(Number)
  const lines: number[][] = Array.from({ length: n }, () => [])
  for (let i = 0; i < 3 * m; i += 3) lines[data[i] - 1].push(data[i + 1] - 1, data[i + 2])

  const visits = new Int32Array(n)
  const prices: number[] = []
  const heap: number[] = []
  push(heap, 0)

  while (heap.length && prices.length < k) {
    const top = pop(heap)
    const town = top % n
    const price = (top - town) / n
    if (visits[town] === k) continue
    visits[town]++
    if (town === n - 1) prices.push(price)
    const list = lines[town]
    for (let i = 0; i < list.length; i += 2) {
      if (visits[list[i]] < k) push(heap, (price + list[i + 1]) * n + list[i])
    }
  }

  return prices.length ? prices.join(" ") : -1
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
