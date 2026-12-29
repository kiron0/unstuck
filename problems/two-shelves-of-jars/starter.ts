function solve(input: string) {
  const [[n, m, q], one, two, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return questions.map(([a, b, c, d, k]) => 0).join("\n")
}
