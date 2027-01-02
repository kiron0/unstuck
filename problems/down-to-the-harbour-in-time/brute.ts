function solve(input: string) {
  const [[n, m, g, s], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 4 || m > 5 || s > 5) throw new Error("Too many cuts for this way")
  const points = n * (s + 1)
  const from = (place: number, hour: number) => hour * n + place - 1
  let best = g
  const side = new Array<boolean>(points).fill(false)
  function choose(hour: number, place: number, cost: number) {
    if (cost >= best) return
    if (hour < 0) {
      if (side[from(1, 0)]) best = cost
      return
    }
    const [nextHour, nextPlace] = place > 1 ? [hour, place - 1] : [hour - 1, n]
    for (const inside of [true, false]) {
      if (inside && hour === s && place === n) continue
      side[from(place, hour)] = inside
      let added = 0
      if (inside) {
        if (hour < s && !side[from(place, hour + 1)]) added = Infinity
        for (const [a, b, p, t] of paths) if (a === place && hour + t <= s && !side[from(b, hour + t)]) added += p
      }
      choose(nextHour, nextPlace, cost + added)
    }
  }
  choose(s, n, 0)
  return best
}
