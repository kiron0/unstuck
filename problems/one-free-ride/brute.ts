function solve(input: string) {
  const [[n], ...buses] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  let answer = Infinity
  for (const free of buses) {
    const cost = Array<number>(n + 1).fill(Infinity)
    cost[1] = 0
    for (let round = 1; round < n; round++) {
      for (const bus of buses) {
        const price = bus === free ? 0 : bus[2]
        cost[bus[1]] = Math.min(cost[bus[1]], cost[bus[0]] + price)
        cost[bus[0]] = Math.min(cost[bus[0]], cost[bus[1]] + price)
      }
    }
    answer = Math.min(answer, cost[n])
  }
  return answer === Infinity ? -1 : answer
}
