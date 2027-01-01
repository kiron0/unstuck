function solve(input: string) {
  const [[n, shortest, longest], days] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const totals = [0]
  for (const day of days) totals.push(totals[totals.length - 1] + day)

  const starts: number[] = []
  let front = 0
  let best = -Infinity
  for (let end = shortest; end <= n; end++) {
    const start = end - shortest
    while (starts.length > front && totals[starts[starts.length - 1]] >= totals[start]) starts.pop()
    starts.push(start)
    if (starts[front] < end - longest) front++
    best = Math.max(best, totals[end] - totals[starts[front]])
  }

  return best
}
