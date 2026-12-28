function solve(input: string) {
  const [[n], changed, ...questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const older = [0, 1, ...changed]
  if (older.length !== n + 1) throw new Error("The second line has the wrong length.")
  return questions
    .map(([a, b]) => {
      while (a !== b) {
        if (a > b) a = older[a]
        else b = older[b]
      }
      return a
    })
    .join("\n")
}
