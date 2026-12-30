function solve(input: string) {
  const [[n, k], parcels] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const total = new Float64Array(n + 1)
  parcels.forEach((parcel, i) => {
    total[i + 1] = total[i] + parcel
  })

  let before = total.map((weight) => weight * weight)
  let now = before
  const fill = (from: number, to: number, low: number, high: number) => {
    if (from > to) return
    const middle = (from + to) >> 1
    let best = low
    now[middle] = Infinity
    for (let start = low; start <= Math.min(high, middle - 1); start++) {
      const bag = total[middle] - total[start]
      const tired = before[start] + bag * bag
      if (tired < now[middle]) {
        now[middle] = tired
        best = start
      }
    }
    fill(from, middle - 1, low, best)
    fill(middle + 1, to, best, high)
  }

  for (let trips = 2; trips <= k; trips++) {
    now = new Float64Array(n + 1).fill(Infinity)
    fill(trips, n, trips - 1, n - 1)
    before = now
  }

  return before[n]
}
