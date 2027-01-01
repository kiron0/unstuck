function solve(input: string) {
  const [[n, , start], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const links: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b, length] of roads) {
    links[a].push(b, length)
    links[b].push(a, length)
  }

  const distances = new Float64Array(n + 1).fill(Infinity)
  const heap = new Heap()
  distances[start] = 0
  heap.push(0, start)
  while (heap.size > 0) {
    const [distance, town] = heap.pop()
    if (distance > distances[town]) continue
    for (let i = 0; i < links[town].length; i += 2) {
      const next = links[town][i]
      const total = distance + links[town][i + 1]
      if (total >= distances[next]) continue
      distances[next] = total
      heap.push(total, next)
    }
  }

  const last = new Float64Array(n + 1).fill(Infinity)
  for (const [a, b, length] of roads) {
    for (const [from, to] of [[a, b], [b, a]]) {
      if (distances[from] + length !== distances[to]) continue
      last[to] = Math.min(last[to], length)
    }
  }

  return last.reduce((sum, length) => (length === Infinity ? sum : sum + length), 0)
}

class Heap {
  keys: number[] = []
  towns: number[] = []

  get size() {
    return this.keys.length
  }

  push(key: number, town: number) {
    let i = this.keys.length
    this.keys.push(key)
    this.towns.push(town)
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (this.keys[parent] <= key) break
      this.keys[i] = this.keys[parent]
      this.towns[i] = this.towns[parent]
      i = parent
    }
    this.keys[i] = key
    this.towns[i] = town
  }

  pop() {
    const top = [this.keys[0], this.towns[0]]
    const key = this.keys.pop()!
    const town = this.towns.pop()!
    const length = this.keys.length
    if (length === 0) return top
    let i = 0
    while (i * 2 + 1 < length) {
      let child = i * 2 + 1
      if (child + 1 < length && this.keys[child + 1] < this.keys[child]) child++
      if (this.keys[child] >= key) break
      this.keys[i] = this.keys[child]
      this.towns[i] = this.towns[child]
      i = child
    }
    this.keys[i] = key
    this.towns[i] = town
    return top
  }
}
