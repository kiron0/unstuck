function solve(input: string) {
  const [[n], ...pairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const table = Array<number>(1 << n).fill(0)
  const best = Array<number>(1 << n).fill(0)

  for (let group = 1; group < 1 << n; group++) {
    const lowest = group & -group
    const rest = group ^ lowest
    const guest = Math.log2(lowest)
    table[group] = table[rest]
    for (let other = guest + 1; other < n; other++) {
      if ((rest >> other) & 1) table[group] += pairs[guest][other]
    }

    best[group] = -Infinity
    for (let part = rest; part >= 0; part = part ? (part - 1) & rest : -1) {
      best[group] = Math.max(best[group], table[part | lowest] + best[rest ^ part])
    }
  }

  return best[(1 << n) - 1]
}
