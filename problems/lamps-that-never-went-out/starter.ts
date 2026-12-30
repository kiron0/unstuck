function solve(input: string) {
  const [, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return questions.map(([a, b]) => 0).join("\n")
}
