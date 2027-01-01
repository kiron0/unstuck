const NO_LIMIT = 1000000

function solve(input: string) {
  const [[n], here, needed, ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const sink = 2 * n + 1
  const room = Array.from({ length: sink + 1 }, () => new Int32Array(sink + 1))
  for (let village = 1; village <= n; village++) {
    room[0][village] = here[village - 1]
    room[n + village][sink] = needed[village - 1]
    room[village][n + village] = NO_LIMIT
  }
  for (const [a, b] of roads) {
    for (const [from, to] of [[a, b], [b, a]]) room[from][n + to] = NO_LIMIT
  }

  let filled = 0
  while (true) {
    const from = findWay(room, sink)
    if (from[sink] < 0) return filled
    let amount = NO_LIMIT
    for (let place = sink; place !== 0; place = from[place]) {
      amount = Math.min(amount, room[from[place]][place])
    }
    for (let place = sink; place !== 0; place = from[place]) {
      room[from[place]][place] -= amount
      room[place][from[place]] += amount
    }
    filled += amount
  }
}

function findWay(room: Int32Array[], sink: number) {
  const from = new Int32Array(sink + 1).fill(-1)
  const waiting = [0]
  from[0] = 0
  for (const place of waiting) {
    for (let next = 1; next <= sink; next++) {
      if (from[next] >= 0 || room[place][next] === 0) continue
      from[next] = place
      waiting.push(next)
    }
  }
  return from
}
