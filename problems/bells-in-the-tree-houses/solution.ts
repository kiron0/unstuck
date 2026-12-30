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

  const bell = Array<boolean>(n + 1).fill(false)
  const hears = Array<boolean>(n + 1).fill(false)
  let bells = 0
  for (const house of order.reverse()) {
    if (hears[house] || bell[front[house]]) continue
    const place = front[house] || house
    bell[place] = true
    hears[place] = true
    hears[front[place]] = true
    bells++
  }

  return bells
}
