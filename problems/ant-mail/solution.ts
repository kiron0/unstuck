function solve(input: string) {
  const [n, k, ...ends] = input.trim().split(/\s+/).map(Number)
  const tunnels: number[][] = Array.from({ length: n }, () => [])
  for (let i = 0; i < ends.length; i += 2) {
    tunnels[ends[i] - 1].push(ends[i + 1] - 1)
    tunnels[ends[i + 1] - 1].push(ends[i] - 1)
  }

  const above = new Int32Array(n).fill(-1)
  const order = [0]
  for (const room of order) {
    for (const next of tunnels[room]) {
      if (next === above[room]) continue
      above[next] = room
      order.push(next)
    }
  }

  const width = k + 1
  const reach = new Int32Array(n * width)
  for (let room = 0; room < n; room++) reach[room * width] = 1

  let pairs = 0
  for (const room of order.reverse()) {
    if (above[room] < 0) continue
    const at = room * width
    const up = above[room] * width
    for (let d = 0; d < k; d++) pairs += reach[at + d] * reach[up + k - 1 - d]
    for (let d = 0; d < k; d++) {
      reach[up + d + 1] += reach[at + d]
    }
  }

  return pairs
}
