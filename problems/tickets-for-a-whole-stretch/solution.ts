function solve(input: string) {
  const [[n, , start], ...tickets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let size = 1
  while (size < n) size *= 2

  const first = new Int32Array(size * 3).fill(-1)
  const following: number[] = []
  const targets: number[] = []
  const costs: number[] = []

  function link(from: number, to: number, cost: number) {
    following.push(first[from])
    first[from] = targets.length
    targets.push(to)
    costs.push(cost)
  }

  function upper(block: number) {
    return block < size ? block + size * 2 : block
  }

  function blocks(left: number, right: number, visit: (block: number) => void) {
    let low = left - 1 + size
    let high = right + size
    while (low < high) {
      if (low % 2 === 1) visit(low++)
      if (high % 2 === 1) visit(--high)
      low /= 2
      high /= 2
    }
  }

  for (let block = 1; block < size; block++) {
    for (const half of [block * 2, block * 2 + 1]) {
      link(block, half, 0)
      link(upper(half), upper(block), 0)
    }
  }

  for (const [form, place, left, right, price] of tickets) {
    const town = place - 1 + size
    if (form === 1) blocks(left, right, (block) => link(town, block, price))
    else blocks(left, right, (block) => link(upper(block), town, price))
  }

  const prices = new Float64Array(size * 3).fill(Infinity)
  const heap = new Heap()
  prices[start - 1 + size] = 0
  heap.push(0, start - 1 + size)

  while (heap.size > 0) {
    const [price, place] = heap.pop()
    if (price > prices[place]) continue
    for (let i = first[place]; i >= 0; i = following[i]) {
      const total = price + costs[i]
      if (total >= prices[targets[i]]) continue
      prices[targets[i]] = total
      heap.push(total, targets[i])
    }
  }

  return Array.from(prices.slice(size, size + n), (price) => (price === Infinity ? -1 : price)).join(" ")
}

class Heap {
  keys: number[] = []
  places: number[] = []

  get size() {
    return this.keys.length
  }

  push(key: number, place: number) {
    let i = this.keys.length
    this.keys.push(key)
    this.places.push(place)
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (this.keys[parent] <= key) break
      this.keys[i] = this.keys[parent]
      this.places[i] = this.places[parent]
      i = parent
    }
    this.keys[i] = key
    this.places[i] = place
  }

  pop() {
    const top = [this.keys[0], this.places[0]]
    const key = this.keys.pop()!
    const place = this.places.pop()!
    const length = this.keys.length
    if (length === 0) return top
    let i = 0
    while (i * 2 + 1 < length) {
      let child = i * 2 + 1
      if (child + 1 < length && this.keys[child + 1] < this.keys[child]) child++
      if (this.keys[child] >= key) break
      this.keys[i] = this.keys[child]
      this.places[i] = this.places[child]
      i = child
    }
    this.keys[i] = key
    this.places[i] = place
    return top
  }
}
