function solve(input: string) {
  const [first, second, ...rest] = input.trim().split("\n")
  const [n, m] = first.split(" ").map(Number)
  const limits = second.split(" ").map(Number)
  const paths = rest.map((line) => line.split(" ").map(Number))

  return 0
}
