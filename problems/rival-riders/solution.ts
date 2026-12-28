const MOD = 1000000007

function solve(input: string) {
  const [n, m, ...lines] = input.trim().split(/\s+/).map(Number)
  const roads: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = 0; i < 3 * m; i += 3) roads[lines[i]].push(lines[i + 1], lines[i + 2])

  const best = Array<number>(n + 1).fill(Infinity)
  const ways = Array<number>(n + 1).fill(0)
  best[1] = 0
  ways[1] = 1
  const states = n + 1
  const heap = [1]
  while (heap.length) {
    const top = pop(heap)
    const at = top % states
    if ((top - at) / states > best[at]) continue
    for (let i = 0; i < roads[at].length; i += 2) {
      const to = roads[at][i]
      const arrive = best[at] + roads[at][i + 1]
      if (arrive < best[to]) {
        [best[to], ways[to]] = [arrive, 0]
        push(heap, arrive * states + to)
      }
      if (arrive === best[to]) ways[to] = (ways[to] + ways[at]) % MOD
    }
  }

  return best[n] === Infinity ? "-1" : `${best[n]} ${ways[n]}`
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
