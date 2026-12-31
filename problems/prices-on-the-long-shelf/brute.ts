function solve(input: string) {
  const [[n, q], prices, ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 4000000) throw new Error("Too many items for this way")
  const answers: number[] = []
  for (const [kind, a, b, factor, extra] of lines) {
    let total = 0
    for (let i = a - 1; i < b; i++) {
      if (kind === 1) prices[i] = (prices[i] * factor + extra) % 1000000
      else total += prices[i]
    }
    if (kind === 2) answers.push(total % 1000000)
  }
  return answers.join("\n")
}
