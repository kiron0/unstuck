function solve(input: string) {
  const [[n], limits, ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const target: number[] = []
  const room: number[] = []
  const leaving = Array.from({ length: 2 * n + 1 }, () => [] as number[])
  const connect = (from: number, to: number, limit: number) => {
    leaving[from].push(target.push(to) - 1)
    leaving[to].push(target.push(from) - 1)
    room.push(limit, 0)
  }

  limits.forEach((limit, i) => connect(i + 2, i + 2 + n, limit))
  for (const [a, b] of paths) {
    connect(a + n, b, Infinity)
    connect(b + n, a, Infinity)
  }

  const findWay = () => {
    const used = Array<number>(2 * n + 1).fill(-1)
    const queue = [1 + n]
    for (const door of queue) {
      for (const edge of leaving[door]) {
        if (room[edge] === 0 || target[edge] === 1 + n || used[target[edge]] >= 0) continue
        used[target[edge]] = edge
        queue.push(target[edge])
      }
    }
    const way: number[] = []
    for (let door = n; used[door] >= 0; door = target[used[door] ^ 1]) way.push(used[door])
    return way
  }

  let visitors = 0
  for (let way = findWay(); way.length; way = findWay()) {
    const push = Math.min(...way.map((edge) => room[edge]))
    for (const edge of way) [room[edge], room[edge ^ 1]] = [room[edge] - push, room[edge ^ 1] + push]
    visitors += push
  }

  return visitors
}
