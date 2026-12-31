function solve(input: string) {
  const [[, m, start, goal], ...rows] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const lines = rows.map((row) => row.slice(1))
  const listed = lines.reduce((sum, stops) => sum + stops.length, 0)
  if (listed * m > 20000000) throw new Error("Too many lines for this way")
  const reached = new Set([start])
  for (let tickets = 0; ; tickets++) {
    if (reached.has(goal)) return String(tickets)
    const before = reached.size
    const open = lines.filter((stops) => stops.some((stop) => reached.has(stop)))
    open.flat().forEach((stop) => reached.add(stop))
    if (reached.size === before) return "-1"
  }
}
