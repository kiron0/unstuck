function solve(input: string) {
  const [first, ...rows] = input.trim().split("\n")
  const [h, w] = first.split(" ").map(Number)
  const start = h * w
  const end = start + 1
  const leaving: number[][] = Array.from({ length: end + 1 }, () => [])
  const target: number[] = []
  const room: number[] = []

  const connect = (from: number, to: number, there: number, back: number) => {
    leaving[from].push(target.length)
    leaving[to].push(target.length + 1)
    target.push(to, from)
    room.push(there, back)
  }

  let tickets = 0
  rows.forEach((row, r) => {
    row.split("").forEach((cushion, c) => {
      const seat = r * w + c
      const near = [r + 1 < h ? seat + w : -1, c + 1 < w ? seat + 1 : -1].filter((next) => next >= 0)
      for (const next of near) {
        connect(seat, next, 1, 1)
        tickets++
      }
      if (cushion === ".") return
      if ((cushion === "B") === ((r + c) % 2 === 0)) connect(start, seat, Infinity, 0)
      else connect(seat, end, Infinity, 0)
    })
  })

  const push = () => {
    const used = new Int32Array(end + 1).fill(-1)
    const queue = [start]
    for (const place of queue) {
      for (const link of leaving[place]) {
        const next = target[link]
        if (!room[link] || used[next] >= 0 || next === start) continue
        used[next] = link
        queue.push(next)
      }
      if (used[end] >= 0) break
    }
    if (used[end] < 0) return false
    for (let place = end; place !== start; place = target[used[place] ^ 1]) {
      room[used[place]]--
      room[used[place] ^ 1]++
    }
    return true
  }

  while (push()) tickets--
  return tickets
}
