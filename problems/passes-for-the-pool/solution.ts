function solve(input: string) {
  const [[n, k], days, ...passes] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const first = new Array<number>(k).fill(0)
  const cost = [0]
  for (let i = 0; i < n; i++) {
    let best = Infinity
    passes.forEach(([length, price], kind) => {
      while (days[first[kind]] <= days[i] - length) first[kind]++
      best = Math.min(best, cost[first[kind]] + price)
    })
    cost.push(best)
  }

  return String(cost[n])
}
