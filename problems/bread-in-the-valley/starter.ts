function solve(input: string) {
  const [[n, q], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const roads = lines.slice(0, n - 1)
  const events = lines.slice(n - 1)

  return 0
}
