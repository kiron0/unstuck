function push(heap: number[], key: number) {
  let i = heap.push(key) - 1
  while (i > 0 && heap[(i - 1) >> 1] > key) {
    heap[i] = heap[(i - 1) >> 1]
    i = (i - 1) >> 1
  }
  heap[i] = key
}

function pop(heap: number[]) {
  const top = heap[0]
  const key = heap.pop()!
  const size = heap.length
  if (size === 0) return top
  let i = 0
  for (let child = 1; child < size; child = 2 * i + 1) {
    if (child + 1 < size && heap[child + 1] < heap[child]) child++
    if (heap[child] >= key) break
    heap[i] = heap[child]
    i = child
  }
  heap[i] = key
  return top
}

function spread(prices: Float64Array, links: number[][][]) {
  const size = prices.length
  const heap: number[] = []
  prices.forEach((price, place) => {
    if (price < Infinity) push(heap, price * size + place)
  })
  while (heap.length) {
    const key = pop(heap)
    const place = key % size
    const price = (key - place) / size
    if (price > prices[place]) continue
    for (const [next, cost] of links[place]) {
      if (price + cost >= prices[next]) continue
      prices[next] = price + cost
      push(heap, prices[next] * size + next)
    }
  }
}

function solve(input: string) {
  const [[n, , k], huts, ...pipes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const links: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, cost] of pipes) {
    links[a].push([b, cost])
    links[b].push([a, cost])
  }

  const full = (1 << (k - 1)) - 1
  const table = Array.from({ length: full + 1 }, () => new Float64Array(n + 1).fill(Infinity))
  for (let i = 0; i < k - 1; i++) table[1 << i][huts[i]] = 0
  for (let set = 1; set <= full; set++) {
    const prices = table[set]
    for (let part = (set - 1) & set; part > set - part; part = (part - 1) & set) {
      const one = table[part]
      const other = table[set - part]
      for (let place = 1; place <= n; place++) {
        const price = one[place] + other[place]
        if (price < prices[place]) prices[place] = price
      }
    }
    spread(prices, links)
  }

  return String(table[full][huts[k - 1]])
}
