function solve(input: string) {
  const [[n], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let roads = lines.map(([a, b, price]) => [a - 1, b - 1, price])
  let towns = n
  let capital = 0
  let total = 0

  while (true) {
    const cheapest = Array<number>(towns).fill(Infinity)
    const from = Array<number>(towns).fill(0)
    for (const [a, b, price] of roads) {
      if (price >= cheapest[b]) continue
      cheapest[b] = price
      from[b] = a
    }
    cheapest[capital] = 0
    for (const price of cheapest) total += price
    if (total === Infinity) return -1

    const names = Array<number>(towns).fill(-1)
    const seen = Array<number>(towns).fill(-1)
    let count = 0
    for (let start = 0; start < towns; start++) {
      let town = start
      while (town !== capital && names[town] < 0 && seen[town] !== start) {
        seen[town] = start
        town = from[town]
      }
      if (town === capital || names[town] >= 0) continue
      while (names[town] < 0) {
        names[town] = count
        town = from[town]
      }
      count++
    }
    if (!count) return total

    for (let town = 0; town < towns; town++) if (names[town] < 0) names[town] = count++
    const rest: number[][] = []
    for (const [a, b, price] of roads) {
      const [one, other] = [names[a], names[b]]
      if (one !== other) rest.push([one, other, price - cheapest[b]])
    }
    roads = rest
    towns = count
    capital = names[capital]
  }
}
