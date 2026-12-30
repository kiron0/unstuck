function solve(input: string) {
  const [[n], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [a, b] of paths) {
    near[a].push(b)
    near[b].push(a)
  }

  let shortest = Infinity
  for (let start = 1; start <= n; start++) {
    const steps = new Int32Array(n + 1).fill(-1)
    const from = new Int32Array(n + 1)
    const queue = [start]
    steps[start] = 0
    for (const now of queue) {
      if (2 * steps[now] >= shortest) break
      for (const next of near[now]) {
        if (next === from[now]) continue
        if (steps[next] >= 0) {
          shortest = Math.min(shortest, steps[now] + steps[next] + 1)
          continue
        }
        steps[next] = steps[now] + 1
        from[next] = now
        queue.push(next)
      }
    }
  }
  return shortest === Infinity ? -1 : shortest
}
