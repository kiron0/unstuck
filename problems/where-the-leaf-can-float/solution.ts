function bits(value: number) {
  let count = value - ((value >>> 1) & 0x55555555)
  count = (count & 0x33333333) + ((count >>> 2) & 0x33333333)
  return (((count + (count >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24
}

function solve(input: string) {
  const [[n], ...streams] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const next: number[][] = Array.from({ length: n }, () => [])
  const incoming = new Int32Array(n)
  for (const [a, b] of streams) {
    next[a - 1].push(b - 1)
    incoming[b - 1]++
  }

  const order: number[] = []
  for (let pond = 0; pond < n; pond++) if (incoming[pond] === 0) order.push(pond)
  for (const pond of order) {
    for (const lower of next[pond]) if (--incoming[lower] === 0) order.push(lower)
  }

  const words = Math.ceil(n / 32)
  const sets = new Int32Array(n * words)
  const answer = new Array<number>(n).fill(0)
  for (const pond of order.reverse()) {
    const own = pond * words
    sets[own + (pond >> 5)] = 1 << (pond & 31)
    for (const lower of next[pond]) {
      const other = lower * words
      for (let i = 0; i < words; i++) sets[own + i] |= sets[other + i]
    }
    for (let i = 0; i < words; i++) answer[pond] += bits(sets[own + i])
  }

  return answer.join(" ")
}
