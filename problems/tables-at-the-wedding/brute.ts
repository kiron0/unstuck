function solve(input: string) {
  const [[n], ...pairs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 10) throw new Error("Too many guests for this way")
  let best = -Infinity
  const tables: number[][] = []
  const seat = (guest: number, mood: number) => {
    if (guest === n) {
      best = Math.max(best, mood)
      return
    }
    for (const table of [...tables]) {
      const more = table.reduce((sum, other) => sum + pairs[guest][other], 0)
      table.push(guest)
      seat(guest + 1, mood + more)
      table.pop()
    }
    tables.push([guest])
    seat(guest + 1, mood)
    tables.pop()
  }
  seat(0, 0)
  return best
}
