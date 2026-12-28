function solve(input: string) {
  const [n, ...speeds] = input.trim().split(/\s+/).map(Number)
  const sorted = [...new Set(speeds)].sort((a, b) => a - b)
  const rank = new Map(sorted.map((speed, i) => [speed, i + 1]))

  const add = (tree: Float64Array, i: number, value: number) => {
    for (; i < tree.length; i += i & -i) tree[i] += value
  }
  const sum = (tree: Float64Array, i: number) => {
    let total = 0
    for (; i > 0; i -= i & -i) total += tree[i]
    return total
  }

  const singles = new Float64Array(sorted.length + 1)
  const pairs = new Float64Array(sorted.length + 1)
  let trios = 0
  for (const speed of speeds) {
    const own = rank.get(speed)!
    const below = own - 1
    trios += sum(pairs, below)
    add(pairs, own, sum(singles, below))
    add(singles, own, 1)
  }

  return trios
}
