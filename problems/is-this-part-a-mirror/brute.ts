function solve(input: string) {
  const [sizes, sign, ...events] = input.trim().split("\n")
  const [n, m] = sizes.split(" ").map(Number)
  if (n * m > 10000000) throw new Error("The sign is too long for this way")
  const letters = [...sign]
  const answers: string[] = []
  for (const event of events) {
    const [kind, a, b] = event.split(" ")
    if (kind === "1") {
      letters[Number(a) - 1] = b
      continue
    }
    const part = letters.slice(Number(a) - 1, Number(b))
    answers.push(part.join("") === [...part].reverse().join("") ? "yes" : "no")
  }
  return answers.join("\n")
}
