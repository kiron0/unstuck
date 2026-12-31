function solve(input: string) {
  const [[n], waiting, ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const bikes = [0, ...waiting]
  const roads: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [u, v, length] of lines) {
    roads[u].push([v, length])
    roads[v].push([u, length])
  }

  const best = bikes.map(() => new Float64Array(1001).fill(Infinity))
  const heap: number[][] = []

  const push = (entry: number[]) => {
    let i = heap.push(entry) - 1
    while (i && heap[(i - 1) >> 1][0] > entry[0]) {
      heap[i] = heap[(i - 1) >> 1]
      i = (i - 1) >> 1
    }
    heap[i] = entry
  }
  const pop = () => {
    const top = heap[0]
    const entry = heap.pop()!
    if (!heap.length) return top
    let i = 0
    for (let child = 1; child < heap.length; child = 2 * i + 1) {
      if (child + 1 < heap.length && heap[child + 1][0] < heap[child][0]) child++
      if (heap[child][0] >= entry[0]) break
      heap[i] = heap[child]
      i = child
    }
    heap[i] = entry
    return top
  }

  best[1][bikes[1]] = 0
  push([0, 1, bikes[1]])

  while (heap.length) {
    const [time, town, slow] = pop()
    if (town === n) return time
    if (time > best[town][slow]) continue
    for (const [next, length] of roads[town]) {
      const bike = Math.min(slow, bikes[next])
      const arrival = time + length * slow
      if (arrival >= best[next][bike]) continue
      best[next][bike] = arrival
      push([arrival, next, bike])
    }
  }
}
