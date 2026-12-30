function solve(input: string) {
  const [, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (questions.some(([a, b]) => b - a > 1000)) throw new Error("Too many numbers for this way")
  return questions
    .map(([a, b]) => {
      let on = a
      for (let count = a; count <= b; count++) on &= count
      return on
    })
    .join("\n")
}
