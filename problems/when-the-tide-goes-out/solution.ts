function solve(input: string) {
  const [[h, w], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (rows[0][1] > 1 && rows[1][0] > 1) return -1

  const times = new Float64Array(h * w).fill(Infinity)
  const heap = new Heap()
  times[0] = 0
  heap.push(0, 0)

  while (heap.size > 0) {
    const [time, stone] = heap.pop()
    if (stone === h * w - 1) return time
    if (time > times[stone]) continue
    const row = Math.floor(stone / w)
    const column = stone % w
    for (const [down, right] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
      const dry = rows[row + down]?.[column + right]
      if (dry === undefined) continue
      const arrival = Math.max(time + 1, dry + ((dry - time + 1) % 2))
      const next = stone + down * w + right
      if (arrival >= times[next]) continue
      times[next] = arrival
      heap.push(arrival, next)
    }
  }
  return -1
}

class Heap {
  keys: number[] = []
  stones: number[] = []

  get size() {
    return this.keys.length
  }

  push(key: number, stone: number) {
    let i = this.keys.length
    this.keys.push(key)
    this.stones.push(stone)
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (this.keys[parent] <= key) break
      this.keys[i] = this.keys[parent]
      this.stones[i] = this.stones[parent]
      i = parent
    }
    this.keys[i] = key
    this.stones[i] = stone
  }

  pop() {
    const top = [this.keys[0], this.stones[0]]
    const key = this.keys.pop()!
    const stone = this.stones.pop()!
    const length = this.keys.length
    if (length === 0) return top
    let i = 0
    while (i * 2 + 1 < length) {
      let child = i * 2 + 1
      if (child + 1 < length && this.keys[child + 1] < this.keys[child]) child++
      if (this.keys[child] >= key) break
      this.keys[i] = this.keys[child]
      this.stones[i] = this.stones[child]
      i = child
    }
    this.keys[i] = key
    this.stones[i] = stone
    return top
  }
}
