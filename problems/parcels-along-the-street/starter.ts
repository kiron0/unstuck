function solve(input: string) {
  const [first, street, ...lines] = input.trim().split("\n")
  const [n] = first.split(" ").map(Number)
  const answers: number[] = []

  for (const line of lines) {
    const [kind, a, b] = line.split(" ").map(Number)
    if (kind === 2) answers.push(Math.min(n, street.slice(a - 1, b).split("W").length - 1))
  }

  return answers.join("\n")
}
