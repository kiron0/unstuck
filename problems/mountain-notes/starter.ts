function solve(input: string) {
  const [first, ...events] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)

  for (const event of events) {
    const [kind, ...numbers] = event.split(" ")
    const [a, b, d] = numbers.map(Number)
  }

  return "unknown"
}
