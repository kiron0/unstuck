function solve(input: string) {
  const [, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const shared = ([low, high]: number[]) => {
    while (high > low) high &= high - 1
    return high
  }

  return questions.map(shared).join("\n")
}
