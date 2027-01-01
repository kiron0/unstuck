function solve(input: string) {
  const [[, k], ...rowers] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  rowers.sort((a, b) => b[1] - a[1])
  const crew = new Heap()
  let strength = 0
  let best = 0
  for (const [power, pace] of rowers) {
    crew.push(power)
    strength += power
    if (crew.size > k) strength -= crew.pop()
    if (crew.size === k) best = Math.max(best, strength * pace)
  }
  return best
}

class Heap {
  items: number[] = []

  get size() {
    return this.items.length
  }

  push(value: number) {
    let i = this.items.length
    this.items.push(value)
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (this.items[parent] <= value) break
      this.items[i] = this.items[parent]
      i = parent
    }
    this.items[i] = value
  }

  pop() {
    const top = this.items[0]
    const value = this.items.pop()!
    const length = this.items.length
    if (length === 0) return top
    let i = 0
    while (i * 2 + 1 < length) {
      let child = i * 2 + 1
      if (child + 1 < length && this.items[child + 1] < this.items[child]) child++
      if (this.items[child] >= value) break
      this.items[i] = this.items[child]
      i = child
    }
    this.items[i] = value
    return top
  }
}
