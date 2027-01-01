function solve(input: string) {
  const [[n, q], prices, ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 10000000) throw new Error("The road is too long for this way")
  const answers: number[] = []
  for (const [kind, house, price] of events) {
    if (kind === 1) {
      prices[house - 1] = price
      continue
    }
    let best = Infinity
    for (let a = 1; a <= n; a++) best = Math.min(best, prices[a - 1] + Math.abs(a - house))
    answers.push(best)
  }
  return answers.join("\n")
}
