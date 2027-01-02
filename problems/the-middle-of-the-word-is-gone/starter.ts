function solve(input: string) {
  const [size, ...lines] = input.trim().split("\n")
  const [n, q] = size.split(" ").map(Number)
  const words = lines.slice(0, n)
  const pieces = lines.slice(n).map((line) => line.split(" "))

  return pieces.map(() => 0).join("\n")
}
