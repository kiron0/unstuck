function solve(input: string) {
  const [, ...words] = input.trim().split("\n")

  return words.map((word) => (word ? "no" : "mirror")).join("\n")
}
