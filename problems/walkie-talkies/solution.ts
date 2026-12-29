function solve(input: string) {
  const [n, ...ends] = input.trim().split(/\s+/).map(Number)
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = 0; i < ends.length; i += 2) {
    near[ends[i]].push(ends[i + 1])
    near[ends[i + 1]].push(ends[i])
  }

  const front = Array<number>(n + 1).fill(0)
  const order = [1]
  for (const house of order) {
    for (const next of near[house]) {
      if (next === front[house]) continue
      front[next] = house
      order.push(next)
    }
  }

  const busy = Array<boolean>(n + 1).fill(false)
  busy[0] = true
  let pairs = 0
  for (const house of order.reverse()) {
    if (busy[house] || busy[front[house]]) continue
    busy[house] = busy[front[house]] = true
    pairs++
  }

  return pairs
}
