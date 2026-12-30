function solve(input: string) {
  const [[n], ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const sums = Array<number>(4 * n).fill(0)
  const firsts = Array<number>(4 * n).fill(0)
  const steps = Array<number>(4 * n).fill(0)

  const mark = (node: number, size: number, first: number, step: number) => {
    sums[node] += size * first + (step * size * (size - 1)) / 2
    firsts[node] += first
    steps[node] += step
  }

  const pass = (node: number, left: number, right: number) => {
    mark(2 * node, left, firsts[node], steps[node])
    mark(2 * node + 1, right, firsts[node] + left * steps[node], steps[node])
    firsts[node] = steps[node] = 0
  }

  const walk = (node: number, from: number, to: number, a: number, b: number) => {
    if (b < from || to < a) return
    if (a <= from && to <= b) return mark(node, to - from + 1, from - a + 1, 1)
    const middle = (from + to) >> 1
    pass(node, middle - from + 1, to - middle)
    walk(2 * node, from, middle, a, b)
    walk(2 * node + 1, middle + 1, to, a, b)
    sums[node] = sums[2 * node] + sums[2 * node + 1]
  }

  const ask = (node: number, from: number, to: number, a: number, b: number): number => {
    if (b < from || to < a) return 0
    if (a <= from && to <= b) return sums[node]
    const middle = (from + to) >> 1
    pass(node, middle - from + 1, to - middle)
    return ask(2 * node, from, middle, a, b) + ask(2 * node + 1, middle + 1, to, a, b)
  }

  const answers: number[] = []
  for (const [kind, a, b] of events) {
    if (kind === 1) walk(1, 1, n, a, b)
    else answers.push(ask(1, 1, n, a, b))
  }
  return answers.join("\n")
}
