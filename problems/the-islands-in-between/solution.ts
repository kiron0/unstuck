function solve(input: string) {
  const [n, , ...ends] = input.trim().split(/\s+/).map(Number)
  const ferries: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = 0; i < ends.length; i += 2) {
    ferries[ends[i]].push(ends[i + 1])
    ferries[ends[i + 1]].push(ends[i])
  }

  const entered = new Int32Array(n + 1)
  const high = new Int32Array(n + 1)
  const used = new Int32Array(n + 1)
  const needed = new Set<number>()
  const path = [1]
  let clock = 1
  let branches = 0
  entered[1] = high[1] = 1

  while (path.length) {
    const island = path[path.length - 1]
    if (used[island] < ferries[island].length) {
      const next = ferries[island][used[island]++]
      if (entered[next]) {
        high[island] = Math.min(high[island], entered[next])
      } else {
        entered[next] = high[next] = ++clock
        path.push(next)
      }
      continue
    }

    path.pop()
    if (!path.length) break
    const before = path[path.length - 1]
    if (before === 1) {
      branches++
      continue
    }
    high[before] = Math.min(high[before], high[island])
    if (high[island] >= entered[before]) needed.add(before)
  }

  if (branches > 1) needed.add(1)
  if (!needed.size) return 0
  return `${needed.size}\n${[...needed].sort((one, other) => one - other).join(" ")}`
}
