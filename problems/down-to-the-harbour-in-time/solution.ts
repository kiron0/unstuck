function solve(input: string) {
  const [[n, , people, limit], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const harbour = n
  const at = (place: number, hour: number) => hour * n + place - 1
  const size = n * (limit + 1)
  const links: number[][] = Array.from({ length: size }, () => [])
  const target: number[] = []
  const free: number[] = []

  function connect(from: number, to: number, room: number) {
    links[from].push(target.length)
    target.push(to)
    free.push(room)
    links[to].push(target.length)
    target.push(from)
    free.push(0)
  }

  for (let hour = 0; hour < limit; hour++) {
    for (let place = 1; place <= n; place++) {
      const room = people
      connect(at(place, hour), at(place, hour + 1), room)
    }
    for (const [a, b, perHour, hours] of paths) {
      if (hour + hours <= limit) connect(at(a, hour), at(b, hour + hours), perHour)
    }
  }

  const sink = at(harbour, limit)
  let seen: boolean[] = []
  function send(point: number, amount: number): number {
    if (point === sink) return amount
    seen[point] = true
    for (const link of links[point]) {
      if (free[link] === 0 || seen[target[link]]) continue
      const moved = send(target[link], Math.min(amount, free[link]))
      if (moved > 0) {
        free[link] -= moved
        free[link ^ 1] += moved
        return moved
      }
    }
    return 0
  }

  let safe = 0
  while (safe < people) {
    seen = new Array<boolean>(size).fill(false)
    const moved = send(at(1, 0), people - safe)
    if (moved === 0) break
    safe += moved
  }
  return safe
}
