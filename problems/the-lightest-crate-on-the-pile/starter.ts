function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  const answers: (number | string)[] = []

  for (const line of lines) {
    const [action, size] = line.split(" ")
    const weight = Number(size)
    if (action === "ask") answers.push(weight || "none")
  }

  return answers.join("\n")
}
