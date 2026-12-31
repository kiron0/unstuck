function solve(input: string) {
  const [[n, k], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, length] of paths) {
    near[a].push([b, length])
    near[b].push([a, length])
  }

  const removed = Array<boolean>(n + 1).fill(false)
  const parent = new Int32Array(n + 1)
  const size = new Int32Array(n + 1)
  const distance = new Float64Array(n + 1)

  const walk = (start: number, first: number) => {
    const order = [start]
    parent[start] = 0
    distance[start] = first
    for (const house of order) {
      for (const [next, length] of near[house]) {
        if (removed[next] || next === parent[house]) continue
        parent[next] = house
        distance[next] = distance[house] + length
        order.push(next)
      }
    }
    return order
  }

  const count = (start: number, first: number) => {
    const sorted = Float64Array.from(walk(start, first), (house) => distance[house]).sort()
    let pairs = 0
    for (let low = 0, high = sorted.length - 1; low < high; ) {
      if (sorted[low] + sorted[high] <= k) pairs += high - low++
      else high--
    }
    return pairs
  }

  const centre = (start: number) => {
    const order = walk(start, 0)
    for (const house of order) size[house] = 1
    for (let i = order.length - 1; i > 0; i--) {
      if (2 * size[order[i]] >= order.length) return order[i]
      size[parent[order[i]]] += size[order[i]]
    }
    return start
  }

  let pairs = 0
  const parts = [1]
  while (parts.length) {
    const middle = centre(parts.pop()!)
    pairs += count(middle, 0)
    removed[middle] = true
    for (const [next, length] of near[middle]) {
      if (removed[next]) continue
      pairs -= count(next, length)
      parts.push(next)
    }
  }

  return pairs
}
