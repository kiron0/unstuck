function solve(input: string) {
  const [[, start], hands] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const line: number[] = []
  for (let dancer = start; dancer; dancer = hands[dancer - 1]) line.push(dancer)
  const order: number[] = []
  while (line.length) {
    order.push(line.shift()!)
    if (line.length) order.push(line.pop()!)
  }
  return order.join(" ")
}
