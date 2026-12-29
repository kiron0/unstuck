function solve(input: string) {
  const [[k], ...lines] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const groups = lines.map(([, ...heights]) => heights)

  return "0 0"
}
