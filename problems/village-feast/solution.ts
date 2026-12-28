function solve(input: string) {
  const [n, ...data] = input.trim().split(/\s+/).map(Number)
  const paths: number[][] = Array.from({ length: n + 1 }, () => [])
  for (let i = n; i < data.length; i += 3) {
    const [a, b, c] = [data[i], data[i + 1], data[i + 2]]
    paths[a].push(b, c)
    paths[b].push(a, c)
  }

  const before = new Int32Array(n + 1)
  const length = new Int32Array(n + 1)
  const order = [1]
  for (const place of order) {
    for (let i = 0; i < paths[place].length; i += 2) {
      const next = paths[place][i]
      if (next === before[place]) continue
      before[next] = place
      length[next] = paths[place][i + 1]
      order.push(next)
    }
  }

  const behind = [0, ...data.slice(0, n)]
  const total = Array<number>(n + 1).fill(0)
  for (let i = n - 1; i > 0; i--) {
    const place = order[i]
    behind[before[place]] += behind[place]
    total[1] += behind[place] * length[place]
  }

  const everyone = behind[1]
  for (const place of order.slice(1)) {
    const near = before[place]
    total[place] = total[near] + (everyone - 2 * behind[place]) * length[place]
  }

  let best = 1
  for (let place = 2; place <= n; place++) if (total[place] < total[best]) best = place
  return `${best} ${total[best]}`
}
