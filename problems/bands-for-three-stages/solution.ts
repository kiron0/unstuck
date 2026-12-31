function push(heap: number[], value: number) {
  let i = heap.push(value) - 1
  while (i > 0 && heap[(i - 1) >> 1] > value) {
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
    if (child + 1 < size && heap[child + 1] < heap[child]) child++
    if (heap[child] >= value) break
    heap[i] = heap[child]
    i = child
  }
  heap[i] = value
  return top
}

function bestSums(gains: number[], count: number) {
  const heap: number[] = []
  const sums = [count === 0 ? 0 : -Infinity]
  let sum = 0
  for (const gain of gains) {
    push(heap, gain)
    sum += gain
    if (heap.length > count) sum -= pop(heap)
    sums.push(heap.length === count ? sum : -Infinity)
  }
  return sums
}

function solve(input: string) {
  const [[n, x, y], ...bands] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  bands.sort((p, q) => q[0] - q[1] - (p[0] - p[1]))

  const left = bestSums(bands.map(([a, , c]) => a - c), x)
  const right = bestSums(bands.map(([, b, c]) => b - c).reverse(), y)

  let gain = -Infinity
  for (let cut = x; cut <= n - y; cut++) {
    gain = Math.max(gain, left[cut] + right[n - cut])
  }

  return String(bands.reduce((sum, band) => sum + band[2], gain))
}
