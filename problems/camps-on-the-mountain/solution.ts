function solve(input: string) {
  const [, c, ...heights] = input.trim().split(/\s+/).map(Number)

  const cost = [0]
  const lines = [0]
  const from = [0]
  const begin = (camp: number) => cost[camp] + heights[camp] ** 2
  const meet = (one: number, other: number) => Math.ceil((begin(other) - begin(one)) / (2 * (heights[other] - heights[one])))

  let first = 0
  for (let camp = 1; camp < heights.length; camp++) {
    const height = heights[camp]
    while (first + 1 < lines.length && from[first + 1] <= height) first++
    const start = lines[first]
    cost[camp] = cost[start] + (height - heights[start]) ** 2 + c

    let place = meet(lines[lines.length - 1], camp)
    while (lines.length > first + 1 && place <= from[lines.length - 1]) {
      lines.pop()
      from.pop()
      place = meet(lines[lines.length - 1], camp)
    }
    lines.push(camp)
    from.push(place)
  }

  return cost[heights.length - 1]
}
