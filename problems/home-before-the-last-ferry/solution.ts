function solve(input: string) {
  const [[n, , limit], fees, ...roads] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const from: number[][][] = Array.from({ length: n }, () => [])
  for (const [a, b, minutes] of roads) {
    from[a - 1].push([b - 1, minutes])
    from[b - 1].push([a - 1, minutes])
  }

  const cheapest = Array.from({ length: limit + 1 }, () => new Array<number>(n).fill(Infinity))
  cheapest[0][0] = fees[0]
  let best = Infinity
  for (let minute = 0; minute <= limit; minute++) {
    for (let town = 0; town < n; town++) {
      const paid = cheapest[minute][town]
      if (paid === Infinity) continue
      for (const [next, minutes] of from[town]) {
        const arrival = minute + minutes
        if (arrival > limit) continue
        cheapest[arrival][next] = Math.min(cheapest[arrival][next], paid + fees[next])
      }
    }
    best = Math.min(best, cheapest[minute][n - 1])
  }
  return best === Infinity ? -1 : best
}
