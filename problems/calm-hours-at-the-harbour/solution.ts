function solve(input: string) {
  const [n, lo, hi, ...changes] = input.trim().split(/\s+/).map(Number)
  const levels = [0]
  for (const change of changes) levels.push(levels[levels.length - 1] + change)
  const sorted = [...levels].sort((one, other) => one - other)

  const place = (level: number) => {
    let from = 0
    let to = n + 1
    while (from < to) {
      const middle = (from + to) >> 1
      if (sorted[middle] < level) from = middle + 1
      else to = middle
    }
    return from
  }

  const tree = Array<number>(n + 2).fill(0)
  const count = (places: number) => {
    let sum = 0
    for (let i = places; i > 0; i -= i & -i) sum += tree[i]
    return sum
  }

  let stretches = 0
  for (const level of levels) {
    const from = place(level - hi)
    const to = place(level - lo + 1)
    stretches += count(to) - count(from)
    for (let i = place(level) + 1; i <= n + 1; i += i & -i) tree[i]++
  }
  return stretches
}
