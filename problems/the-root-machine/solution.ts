function solve(input: string) {
  const [[n], cards, ...steps] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const sums = new Float64Array(4 * n)

  const build = (block: number, low: number, high: number) => {
    if (low === high) sums[block] = cards[low - 1]
    else {
      const middle = (low + high) >> 1
      build(2 * block, low, middle)
      build(2 * block + 1, middle + 1, high)
      sums[block] = sums[2 * block] + sums[2 * block + 1]
    }
  }

  const roll = (block: number, low: number, high: number, from: number, to: number) => {
    if (from > high || to < low || sums[block] === high - low + 1) return
    if (low === high) sums[block] = Math.floor(Math.sqrt(sums[block]))
    else {
      const middle = (low + high) >> 1
      roll(2 * block, low, middle, from, to)
      roll(2 * block + 1, middle + 1, high, from, to)
      sums[block] = sums[2 * block] + sums[2 * block + 1]
    }
  }

  const ask = (block: number, low: number, high: number, from: number, to: number): number => {
    if (from > high || to < low) return 0
    if (from <= low && high <= to) return sums[block]
    const middle = (low + high) >> 1
    return ask(2 * block, low, middle, from, to) + ask(2 * block + 1, middle + 1, high, from, to)
  }

  build(1, 1, n)
  const answers: number[] = []
  for (const [type, from, to] of steps) {
    if (type === 1) roll(1, 1, n, from, to)
    else answers.push(ask(1, 1, n, from, to))
  }

  return answers.join("\n")
}
