const MOD = 1000000

function solve(input: string) {
  const [[n], prices, ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const totals = new Float64Array(4 * n)
  const factors = new Float64Array(4 * n).fill(1)
  const extras = new Float64Array(4 * n)

  const build = (block: number, from: number, to: number) => {
    if (from === to) {
      totals[block] = prices[from - 1]
      return
    }
    const middle = (from + to) >> 1
    build(2 * block, from, middle)
    build(2 * block + 1, middle + 1, to)
    totals[block] = (totals[2 * block] + totals[2 * block + 1]) % MOD
  }

  const note = (block: number, size: number, factor: number, extra: number) => {
    totals[block] = (totals[block] * factor + size * extra) % MOD
    factors[block] = (factors[block] * factor) % MOD
    extras[block] = (extras[block] * factor + extra) % MOD
  }

  const pass = (block: number, left: number, right: number) => {
    note(2 * block, left, factors[block], extras[block])
    note(2 * block + 1, right, factors[block], extras[block])
    factors[block] = 1
    extras[block] = 0
  }

  const change = (block: number, from: number, to: number, a: number, b: number, factor: number, extra: number) => {
    if (b < from || to < a) return
    if (a <= from && to <= b) return note(block, to - from + 1, factor, extra)
    const middle = (from + to) >> 1
    pass(block, middle - from + 1, to - middle)
    change(2 * block, from, middle, a, b, factor, extra)
    change(2 * block + 1, middle + 1, to, a, b, factor, extra)
    totals[block] = (totals[2 * block] + totals[2 * block + 1]) % MOD
  }

  const ask = (block: number, from: number, to: number, a: number, b: number): number => {
    if (b < from || to < a) return 0
    if (a <= from && to <= b) return totals[block]
    const middle = (from + to) >> 1
    pass(block, middle - from + 1, to - middle)
    return ask(2 * block, from, middle, a, b) + ask(2 * block + 1, middle + 1, to, a, b)
  }

  build(1, 1, n)
  const answers: number[] = []
  for (const [kind, a, b, factor, extra] of lines) {
    if (kind === 1) change(1, 1, n, a, b, factor, extra)
    else answers.push(ask(1, 1, n, a, b) % MOD)
  }
  return answers.join("\n")
}
