function solve(input: string) {
  const [[n], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const from: number[][] = Array.from({ length: n + 1 }, () => [])
  const goal: number[] = []
  const open: number[] = []
  for (const [a, b] of roads) {
    from[a].push(goal.length)
    from[b].push(goal.length + 1)
    goal.push(b, a)
    open.push(1, 0)
  }

  const send = () => {
    const came = new Int32Array(n + 1).fill(-1)
    const queue = [1]
    came[1] = -2
    for (const castle of queue) {
      for (const road of from[castle]) {
        const next = goal[road]
        if (!open[road] || came[next] !== -1) continue
        came[next] = road
        queue.push(next)
      }
    }
    if (came[n] === -1) return false
    for (let castle = n; castle !== 1; ) {
      const road = came[castle]
      open[road] = 0
      open[road ^ 1] = 1
      castle = goal[road ^ 1]
    }
    return true
  }

  let messengers = 0
  while (send()) messengers++
  return messengers
}
