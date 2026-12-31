function solve(input: string) {
  const [line, , ...words] = input.trim().split("\n")

  return words.map(() => 0).join("\n")
}
