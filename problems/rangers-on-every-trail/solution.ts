function solve(input: string) {
  const [[n], ...trails] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const from: number[][] = Array.from({ length: n + 2 }, () => [])
  const goal: number[] = []
  const room: number[] = []
  const join = (a: number, b: number, size: number) => {
    from[a].push(goal.length)
    from[b].push(goal.length + 1)
    goal.push(b, a)
    room.push(size, 0)
  }

  const send = (start: number, end: number) => {
    let total = 0
    while (true) {
      const came = new Int32Array(n + 2).fill(-1)
      const queue = [start]
      for (const place of queue) {
        for (const way of from[place]) {
          const next = goal[way]
          if (!room[way] || next === start || came[next] !== -1) continue
          came[next] = way
          queue.push(next)
        }
      }
      if (came[end] === -1) return total
      let size = Infinity
      for (let place = end; place !== start; place = goal[came[place] ^ 1]) size = Math.min(size, room[came[place]])
      for (let place = end; place !== start; place = goal[came[place] ^ 1]) {
        room[came[place]] -= size
        room[came[place] ^ 1] += size
      }
      total += size
    }
  }

  const extra = new Int32Array(n + 1)
  for (const [a, b, least, most] of trails) {
    join(a, b, most - least)
    extra[a] -= least
    extra[b] += least
  }
  let wanted = 0
  for (let place = 1; place <= n; place++) {
    if (extra[place] > 0) join(0, place, extra[place])
    if (extra[place] < 0) join(place, n + 1, -extra[place])
    wanted += Math.max(0, extra[place])
  }

  const back = goal.length
  join(n, 1, 1000000000)
  if (send(0, n + 1) < wanted) return -1
  const rangers = room[back + 1]
  room[back] = 0
  room[back + 1] = 0
  return rangers - send(n, 1)
}
