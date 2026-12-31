function solve(input: string) {
  const [, ...boxes] = input.trim().split("\n").map(BigInt)

  return boxes.map(() => "row").join("\n")
}
