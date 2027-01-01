function solve(input: string) {
  const [[n], colours, above, ...messages] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const size = new Int32Array(n + 1).fill(1)
  for (let group = n; group > 1; group--) size[above[group - 2]] += size[group]
  const first = new Int32Array(n + 1)
  const free = new Int32Array(n + 1)
  free[1] = 1
  for (let group = 2; group <= n; group++) {
    const parent = above[group - 2]
    first[group] = free[parent]
    free[parent] += size[group]
    free[group] = first[group] + 1
  }

  const mask = new Int32Array(4 * n)
  const note = new Int32Array(4 * n)

  function paint(node: number, low: number, high: number, from: number, to: number, bit: number) {
    if (to <= low || high <= from) return
    if (from <= low && high <= to) {
      mask[node] = note[node] = bit
      return
    }
    const left = 2 * node
    const middle = (low + high) >> 1
    if (note[node]) {
      mask[left] = note[left] = mask[left + 1] = note[left + 1] = note[node]
      note[node] = 0
    }
    paint(left, low, middle, from, to, bit)
    paint(left + 1, middle, high, from, to, bit)
    mask[node] = mask[left] | mask[left + 1]
  }

  function ask(node: number, low: number, high: number, from: number, to: number): number {
    if (to <= low || high <= from) return 0
    if (note[node]) return note[node]
    if (from <= low && high <= to) return mask[node]
    const middle = (low + high) >> 1
    return ask(2 * node, low, middle, from, to) | ask(2 * node + 1, middle, high, from, to)
  }

  colours.forEach((colour, i) => paint(1, 0, n, first[i + 1], first[i + 1] + 1, 1 << (colour - 1)))
  const answers: number[] = []
  for (const [kind, group, colour] of messages) {
    const from = first[group]
    const to = from + size[group]
    if (kind === 1) {
      paint(1, 0, n, from, to, 1 << (colour - 1))
    } else {
      let count = 0
      for (let bits = ask(1, 0, n, from, to); bits; bits &= bits - 1) count++
      answers.push(count)
    }
  }
  return answers.join("\n")
}
