function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)
  const words = lines.slice(0, n)
  const patterns = lines.slice(n)

  return patterns.map((pattern) => 0).join("\n")
}
