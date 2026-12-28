function solve(input: string) {
  const [n, m, ...lines] = input.trim().split(/\s+/).map(Number)
  const buses: number[][] = Array.from({ length: n }, () => [])
  for (let i = 0; i < 3 * m; i += 3) {
    const [a, b, price] = [lines[i] - 1, lines[i + 1] - 1, lines[i + 2]]
    buses[a].push(b, price)
    buses[b].push(a, price)
  }

  const states = 2 * n
  const best = Array<number>(states).fill(Infinity)
  const heap: number[] = []
  const visit = (state: number, cost: number) => {
    if (cost >= best[state]) return
    best[state] = cost
    push(heap, cost * states + state)
  }

  visit(0, 0)
  while (heap.length) {
    const top = pop(heap)
    const state = top % states
    const cost = (top - state) / states
    if (cost > best[state]) continue
    const used = state & 1
    const list = buses[state >> 1]
    for (let i = 0; i < list.length; i += 2) {
      visit(2 * list[i] + used, cost + list[i + 1])
      if (!used) visit(2 * list[i] + 1, cost)
    }
  }

  const answer = best[states - 1]
  return answer === Infinity ? -1 : answer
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
