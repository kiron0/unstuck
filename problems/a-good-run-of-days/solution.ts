function solve(input: string) {
  const [n, k, ...coins] = input.trim().split(/\s+/).map(Number)
  const totals = [0]
  for (const day of coins) totals.push(totals[totals.length - 1] + day)

  const queue: number[] = []
  let front = 0
  let shortest = Infinity
  let first = 0
  for (let end = 0; end <= n; end++) {
    while (front < queue.length && totals[end] - totals[queue[front]] >= k) {
      const start = queue[front++]
      if (end - start < shortest) {
        shortest = end - start
        first = start + 1
      }
    }
    while (front < queue.length && totals[queue[queue.length - 1]] >= totals[end]) queue.pop()
    queue.push(end)
  }

  return first ? `${shortest} ${first}` : -1
}
