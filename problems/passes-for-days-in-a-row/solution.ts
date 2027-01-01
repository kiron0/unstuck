function solve(input: string) {
  const [[, k], tickets] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  tickets.sort((a, b) => a - b)
  const left = new Map<number, number>()
  for (const day of tickets) left.set(day, (left.get(day) ?? 0) + 1)

  const begins: number[] = []
  for (const day of left.keys()) {
    const guests = left.get(day)!
    if (guests === 0) continue
    for (let next = day; next < day + k; next++) {
      const have = left.get(next) ?? 0
      if (have < guests) return "none"
      left.set(next, have - guests)
    }
    for (let i = 0; i < guests; i++) begins.push(day)
  }
  return begins.join(" ")
}
