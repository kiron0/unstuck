function solve(input: string) {
  const [n, ...ends] = input.trim().split(/\s+/).map(Number)
  const pieces: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = 0; i < ends.length; i += 2) {
    pieces[ends[i]].push(ends[i + 1])
    pieces[ends[i + 1]].push(ends[i])
  }

  const below = new Int32Array(n + 1)
  const order = [1]
  for (const point of order) {
    for (const next of pieces[point]) {
      if (next === below[point]) continue
      below[next] = point
      order.push(next)
    }
  }

  const value = new Int32Array(n + 1)
  for (const point of order.reverse()) {
    value[below[point]] ^= value[point] + 1
  }

  const goal = new Int32Array(n + 1)
  const open = [1]
  let wins = 0
  for (const point of open) {
    for (const child of pieces[point]) {
      if (child === below[point]) continue
      const needed = goal[point] ^ value[point] ^ (value[child] + 1)
      if (needed === 0) {
        wins++
        continue
      }
      goal[child] = needed - 1
      open.push(child)
    }
  }

  return wins
}
