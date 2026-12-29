function solve(input: string) {
  const [[n, m], prices, ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const jobs = lines.map(([pay, , ...tools]) => ({ pay, tools }))

  return 0
}
