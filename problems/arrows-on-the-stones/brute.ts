function solve(input: string) {
  const [[n, q], arrows, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 5000000) throw new Error("Too many stones for this way")
  return questions
    .map(([a, b]) => {
      for (let steps = 0; steps <= n; steps++) {
        if (a === b) return steps
        a = arrows[a - 1]
      }
      return -1
    })
    .join("\n")
}
