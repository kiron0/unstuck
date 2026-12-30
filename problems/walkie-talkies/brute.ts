function solve(input: string) {
  const [[n], ...paths] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 1500) throw new Error("Too many houses for this way")
  const near: number[][] = Array.from({ length: n + 1 }, () => [])
  for (const [one, other] of paths) {
    near[one].push(other)
    near[other].push(one)
  }
  const colour = [0, 1]
  const order = [1]
  for (const house of order) {
    for (const next of near[house]) {
      if (colour[next]) continue
      colour[next] = 3 - colour[house]
      order.push(next)
    }
  }
  const partner = Array<number>(n + 1).fill(0)
  const find = (house: number, asked: Set<number>): boolean =>
    near[house].some((next) => {
      if (asked.has(next)) return false
      asked.add(next)
      if (partner[next] && !find(partner[next], asked)) return false
      partner[next] = house
      return true
    })
  return order.filter((house) => colour[house] === 1 && find(house, new Set())).length
}
