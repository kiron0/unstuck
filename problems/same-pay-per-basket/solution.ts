function solve(input: string) {
  const [[, k], ...people] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  people.sort((one, other) => one[1] * other[0] - other[1] * one[0])

  const team: number[] = []
  let total = 0
  let best = Infinity
  for (const [baskets, wish] of people) {
    push(team, -baskets)
    total += baskets
    if (team.length > k) total += pop(team)
    if (team.length === k) best = Math.min(best, Math.ceil((total * wish) / baskets))
  }

  return best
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
