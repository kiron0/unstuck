function solve(input: string) {
  const [n, m, ...data] = input.trim().split(/\s+/).map(Number)
  const times = data.slice(0, n)

  const after: number[][] = Array.from({ length: n }, () => [])
  const open = new Int32Array(n)
  for (let i = n; i < n + 2 * m; i += 2) {
    after[data[i] - 1].push(data[i + 1] - 1)
    open[data[i + 1] - 1]++
  }

  const start = Array<number>(n).fill(0)
  const free: number[] = []
  for (let job = 0; job < n; job++) {
    if (open[job] === 0) free.push(job)
  }

  let ready = 0
  for (const job of free) {
    const end = start[job] + times[job]
    ready = Math.max(ready, end)
    for (const next of after[job]) {
      start[next] = Math.max(start[next], end)
      if (--open[next] === 0) free.push(next)
    }
  }

  return free.length === n ? ready : -1
}
