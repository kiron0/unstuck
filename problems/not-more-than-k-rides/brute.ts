function solve(input: string) {
  const [[n, m, start, goal, rides], ...buses] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7 || m > 12) throw new Error("Too many trips for this way")
  let best = Infinity
  const travel = (town: number, left: number, cost: number, seen: number[]) => {
    if (town === goal) best = Math.min(best, cost)
    if (left === 0) return
    for (const [a, b, price] of buses) {
      if (a === town && !seen.includes(b)) travel(b, left - 1, cost + price, [...seen, b])
    }
  }
  travel(start, rides, 0, [start])
  return String(best === Infinity ? -1 : best)
}
