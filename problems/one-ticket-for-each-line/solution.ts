function solve(input: string) {
  const [[n, , start, goal], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const lines = rows.map((row) => row.slice(1))
  const linesAt: number[][] = Array.from({ length: n + 1 }, () => [])
  lines.forEach((stops, line) => stops.forEach((stop) => linesAt[stop].push(line)))

  const tickets = new Int32Array(n + 1).fill(-1)
  const used = new Uint8Array(lines.length)
  tickets[start] = 0
  const queue = [start]
  for (const stop of queue) {
    for (const line of linesAt[stop]) {
      if (used[line]) continue
      used[line] = 1
      for (const next of lines[line]) {
        if (tickets[next] >= 0) continue
        tickets[next] = tickets[stop] + 1
        queue.push(next)
      }
    }
  }

  return String(tickets[goal])
}
