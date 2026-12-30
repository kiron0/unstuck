function solve(input: string) {
  const [[n, , tank], prices, ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][][] = Array.from({ length: n }, () => [])
  for (const [one, other, need] of roads) {
    near[one - 1].push([other - 1, need])
    near[other - 1].push([one - 1, need])
  }

  const size = tank + 1
  const states = n * size
  const best = Array<number>(states).fill(Infinity)
  const open: number[] = []
  const reach = (state: number, cost: number) => {
    if (cost >= best[state]) return
    best[state] = cost
    push(open, cost * states + state)
  }

  reach(0, 0)
  while (open.length) {
    const item = pop(open)
    const state = item % states
    const cost = (item - state) / states
    if (cost > best[state]) continue

    const litres = state % size
    const village = (state - litres) / size
    if (village === n - 1) return cost
    if (litres < tank) reach(state + 1, cost + prices[village])
    for (const [next, need] of near[village]) {
      if (need <= litres) reach(next * size + litres - need, cost)
    }
  }

  return -1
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
