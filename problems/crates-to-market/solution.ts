function solve(input: string) {
  const [[n, , k], ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const leaving: number[][] = Array.from({ length: n + 1 }, () => [])
  const target: number[] = []
  const room: number[] = []
  const prices: number[] = []
  for (const [a, b, limit, price] of roads) {
    leaving[a].push(target.length)
    leaving[b].push(target.length + 1)
    target.push(b, a)
    room.push(limit, 0)
    prices.push(price, -price)
  }

  const cheapest = () => {
    const best = Array<number>(n + 1).fill(Infinity)
    const used = Array<number>(n + 1).fill(-1)
    const waiting = new Set([1])
    best[1] = 0
    for (const town of waiting) {
      waiting.delete(town)
      for (const edge of leaving[town]) {
        const price = best[town] + prices[edge]
        if (!room[edge] || price >= best[target[edge]]) continue
        best[target[edge]] = price
        used[target[edge]] = edge
        waiting.add(target[edge])
      }
    }
    const way: number[] = []
    for (let town = n; used[town] >= 0; town = target[used[town] ^ 1]) way.push(used[town])
    return { way, price: best[n] }
  }

  let left = k
  let total = 0
  while (left) {
    const { way, price } = cheapest()
    if (!way.length) return -1
    const crates = Math.min(left, ...way.map((edge) => room[edge]))
    for (const edge of way) {
      room[edge] -= crates
      room[edge ^ 1] += crates
    }
    left -= crates
    total += crates * price
  }

  return total
}
