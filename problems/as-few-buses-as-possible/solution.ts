function solve(input: string) {
  const [[n, p], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const minutes = lines.slice(0, p)
  const trips = lines.slice(p)

  const followers = trips.map(([, arrive, , to]) =>
    trips.flatMap(([leave, , from], other) =>
      arrive + minutes[to - 1][from - 1] <= leave ? [other] : [],
    ),
  )

  const before = Array<number>(n).fill(-1)
  const link = (trip: number, asked: Set<number>): boolean => {
    for (const next of followers[trip]) {
      if (asked.has(next)) continue
      asked.add(next)
      if (before[next] < 0 || link(before[next], asked)) {
        before[next] = trip
        return true
      }
    }
    return false
  }

  let buses = n
  for (let trip = 0; trip < n; trip++) if (link(trip, new Set())) buses--
  return buses
}
