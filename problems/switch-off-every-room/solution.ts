function solve(input: string) {
  const [[n], ...doors] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const near: number[][] = Array.from({ length: n }, () => [])
  for (const [a, b] of doors) {
    near[a - 1].push(b - 1)
    near[b - 1].push(a - 1)
  }

  const all = 2 ** n - 1
  const queue = Array.from({ length: n }, (_, room) => 2 ** room * n + room)
  const steps = new Int32Array((all + 1) * n).fill(-1)
  for (const start of queue) steps[start] = 0

  for (const now of queue) {
    const dark = Math.floor(now / n)
    if (dark === all) return String(steps[now])
    for (const room of near[now % n]) {
      const next = (dark | (1 << room)) * n + room
      if (steps[next] >= 0) continue
      steps[next] = steps[now] + 1
      queue.push(next)
    }
  }
}
