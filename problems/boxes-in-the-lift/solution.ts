function solve(input: string) {
  const [n, limit, ...weights] = input.trim().split(/\s+/).map(Number)

  const size = limit + 1
  const best = new Float64Array(2 ** n)
  best[0] = size
  for (let set = 1; set < best.length; set++) {
    best[set] = Infinity
    for (let box = 0; box < n; box++) {
      if (!(set & (1 << box))) continue
      const before = best[set ^ (1 << box)]
      const rides = Math.floor(before / size)
      const last = before - rides * size
      const next = last + weights[box] <= limit ? before + weights[box] : (rides + 1) * size + weights[box]
      if (next < best[set]) best[set] = next
    }
  }

  const all = best[best.length - 1]
  return `${Math.floor(all / size)} ${all % size}`
}
