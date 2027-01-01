function solve(input: string) {
  const [[n, first], behind] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const chain: number[] = []
  for (let boat = first; boat !== 0; boat = behind[boat - 1]) chain.push(boat)
  const order = [...chain.filter((_, i) => i % 2 === 0), ...chain.filter((_, i) => i % 2 === 1)]
  const answer = new Array<number>(n).fill(0)
  order.forEach((boat, i) => (answer[boat - 1] = order[i + 1] ?? 0))
  return `${order[0]}\n${answer.join(" ")}`
}
