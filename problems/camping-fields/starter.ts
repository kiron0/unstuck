function solve(input: string) {
  const [first, second, ...events] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)
  const free = second.split(" ").map(Number)

  for (const event of events) {
    const [kind, value] = event.split(" ")
  }

  return 0
}
