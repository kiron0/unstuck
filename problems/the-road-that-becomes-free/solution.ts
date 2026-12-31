function search(start: number, roads: number[][][]) {
  const price = Array<number>(roads.length).fill(Infinity)
  const done = Array<boolean>(roads.length).fill(false)
  const heap = [[0, start]]
  price[start] = 0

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

  while (heap.length) {
    const [, place] = pop()
    if (done[place]) continue
    done[place] = true
    for (const [next, toll] of roads[place]) {
      if (price[place] + toll >= price[next]) continue
      price[next] = price[place] + toll
      push([price[next], next])
    }
  }

  return price
}

function solve(input: string) {
  const [[n, m], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const list = lines.slice(0, m)
  const trips = lines.slice(m)
  const roads: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [u, v, toll] of list) {
    roads[u].push([v, toll])
    roads[v].push([u, toll])
  }
  const old = roads.map((_, place) => search(place, roads))
  let best = Infinity

  for (const [u, v] of list) {
    let total = 0
    for (const [a, b] of trips) {
      const through = Math.min(old[a][u] + old[v][b], old[a][v] + old[u][b])
      total += Math.min(old[a][b], through)
    }
    best = Math.min(best, total)
  }

  return best
}
