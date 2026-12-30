function solve(input: string) {
  const [, ...words] = input.trim().split("\n")

  return words.join("").length
}
