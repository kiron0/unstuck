function solve(input: string) {
  const [[n], ...lamps] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const distance = (a: number, b: number) =>
    Math.abs(lamps[a][0] - lamps[b][0]) + Math.abs(lamps[a][1] - lamps[b][1])
  const nearest = new Array<number>(n).fill(Infinity)
  const dark = new Set(lamps.keys())
  nearest[0] = 0
  let total = 0

  while (dark.size > 0) {
    let next = -1
    for (const lamp of dark) {
      if (next < 0 || nearest[lamp] < nearest[next]) next = lamp
    }
    dark.delete(next)
    total += nearest[next]
    for (const lamp of dark) {
      nearest[lamp] = Math.min(nearest[lamp], distance(next, lamp))
    }
  }

  return total
}
