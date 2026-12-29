function solve(input: string) {
  const [[n, p], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const minutes = lines.slice(0, p)
  const trips = lines.slice(p)

  return 0
}
