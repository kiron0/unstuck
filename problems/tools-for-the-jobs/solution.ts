function solve(input: string) {
  const [[n, m], prices, ...jobs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const end = n + m + 1
  const leaving: number[][] = Array.from({ length: end + 1 }, () => [])
  const target: number[] = []
  const room: number[] = []
  const connect = (from: number, to: number, limit: number) => {
    leaving[from].push(target.length)
    leaving[to].push(target.length + 1)
    target.push(to, from)
    room.push(limit, 0)
  }

  let profit = 0
  jobs.forEach(([pay, , ...tools], job) => {
    profit += pay
    connect(0, job + 1, pay)
    for (const tool of tools) connect(job + 1, n + tool, Infinity)
  })
  prices.forEach((price, tool) => connect(n + tool + 1, end, price))

  const findWay = () => {
    const used = Array<number>(end + 1).fill(-1)
    const queue = [0]
    for (const place of queue) {
      for (const edge of leaving[place]) {
        if (!room[edge] || !target[edge] || used[target[edge]] >= 0) continue
        used[target[edge]] = edge
        queue.push(target[edge])
      }
      if (used[end] >= 0) break
    }
    const way: number[] = []
    for (let place = end; used[place] >= 0; place = target[used[place] ^ 1]) way.push(used[place])
    return way
  }

  for (let way = findWay(); way.length; way = findWay()) {
    const push = Math.min(...way.map((edge) => room[edge]))
    for (const edge of way) {
      room[edge] -= push
      room[edge ^ 1] += push
    }
    profit -= push
  }

  return profit
}
