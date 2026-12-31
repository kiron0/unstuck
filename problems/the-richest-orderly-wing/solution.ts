function solve(input: string) {
  const [[n], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const rooms = [[0, 0, 0], ...lines]

  const list = [1]
  for (const room of list) {
    const [, left, right] = rooms[room]
    if (left) list.push(left)
    if (right) list.push(right)
  }

  const low = rooms.map(([value]) => value)
  const high = [...low]
  const sum = [...low]
  const tidy = new Array<boolean>(n + 1).fill(true)
  let best = -Infinity
  for (const room of list.reverse()) {
    const [value, left, right] = rooms[room]
    if (left) {
      tidy[room] = tidy[left] && high[left] < value
      low[room] = low[left]
      sum[room] += sum[left]
    }
    if (right) {
      tidy[room] = tidy[room] && tidy[right] && value < low[right]
      high[room] = high[right]
      sum[room] += sum[right]
    }
    if (tidy[room]) best = Math.max(best, sum[room])
  }

  return String(best)
}
