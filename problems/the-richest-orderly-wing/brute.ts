function solve(input: string) {
  const [[n], ...rooms] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 2000) throw new Error("The museum is too large for this way")
  const walk = (room: number): number[] => {
    if (room === 0) return []
    const [value, left, right] = rooms[room - 1]
    return [...walk(left), value, ...walk(right)]
  }
  let best = -Infinity
  for (let room = 1; room <= n; room++) {
    const row = walk(room)
    if (row.some((value, i) => i > 0 && row[i - 1] >= value)) continue
    best = Math.max(best, row.reduce((a, b) => a + b, 0))
  }
  return String(best)
}
