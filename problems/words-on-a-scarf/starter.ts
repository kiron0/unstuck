function solve(input: string) {
  const [scarf, size, ...words] = input.trim().split("\n")
  const k = Number(size)

  return words.map((word) => 0).join("\n")
}
