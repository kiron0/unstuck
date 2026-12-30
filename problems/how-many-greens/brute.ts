function solve(input: string) {
  const [, ...questions] = input.trim().split("\n").map(Number)
  if (questions.length > 10 || questions.some((n) => n > 60)) throw new Error("Too many cups for this way")
  return questions
    .map((n) => {
      const greens = new Set<number>()
      for (let blue = 1; blue <= n; blue++) {
        for (let yellow = 1; yellow <= n; yellow++) greens.add(blue / yellow)
      }
      return greens.size
    })
    .join("\n")
}
