function solve(input: string) {
  const [[n, p], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 9) throw new Error("Too many trips for this way")
  const trips = lines.slice(p).sort((one, other) => one[0] - other[0])
  const plan = (at: number, buses: number[]): number => {
    if (at === n) return buses.length
    let best = plan(at + 1, [...buses, at])
    buses.forEach((last, bus) => {
      const [, arrive, , to] = trips[last]
      const [leave, , from] = trips[at]
      if (arrive + lines[to - 1][from - 1] > leave) return
      best = Math.min(best, plan(at + 1, buses.map((trip, i) => (i === bus ? at : trip))))
    })
    return best
  }
  return plan(0, [])
}
