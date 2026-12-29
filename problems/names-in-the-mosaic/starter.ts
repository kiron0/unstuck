function solve(input: string) {
  const [first, ...lines] = input.trim().split("\n")
  const [rows, columns, n] = first.split(" ").map(Number)
  const floor = lines.slice(0, rows)
  const names = lines.slice(rows)

  return 0
}
