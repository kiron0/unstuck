function solve(input: string) {
  const [[n, q], row, questions] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 10000000) throw new Error("Too many trees for this way")
  return questions.map((height) => {
    const first = row.indexOf(height)
    return first < 0 ? "none" : `${first + 1} ${row.lastIndexOf(height) + 1}`
  }).join("\n")
}
