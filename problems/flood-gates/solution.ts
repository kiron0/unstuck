function solve(input: string) {
  const [n, m, ...canals] = input.trim().split(/\s+/).map(Number)

  const target: number[] = []
  const room: number[] = []
  const leaving = Array.from({ length: n + 1 }, () => [] as number[])
  for (let i = 0; i < m; i++) {
    const [from, to, price] = canals.slice(3 * i, 3 * i + 3)
    leaving[from].push(target.push(to) - 1)
    leaving[to].push(target.push(from) - 1)
    room.push(price, 0)
  }

  const findWay = () => {
    const used = Array<number>(n + 1).fill(-1)
    const queue = [1]
    for (const place of queue) {
      for (const edge of leaving[place]) {
        if (room[edge] === 0 || target[edge] === 1 || used[target[edge]] >= 0) continue
        used[target[edge]] = edge
        queue.push(target[edge])
      }
    }
    const way: number[] = []
    for (let place = n; used[place] >= 0; place = target[used[place] ^ 1]) way.push(used[place])
    return way
  }

  let price = 0
  for (let way = findWay(); way.length; way = findWay()) {
    const push = Math.min(...way.map((edge) => room[edge]))
    for (const edge of way) [room[edge], room[edge ^ 1]] = [room[edge] - push, room[edge ^ 1] + push]
    price += push
  }

  return price
}
