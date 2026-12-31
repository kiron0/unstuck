function solve(input: string) {
  const [, buttons] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const seen = new Map([[0, { count: 1, sum: 0 }]])
  let lamps = 0
  let ways = 0

  buttons.forEach((button, i) => {
    const place = i + 1
    lamps ^= button
    const earlier = seen.get(lamps) ?? { count: 0, sum: 0 }
    ways += earlier.count * (place - 1) - earlier.sum
    seen.set(lamps, { count: earlier.count + 1, sum: earlier.sum + place })
  })

  return ways
}
