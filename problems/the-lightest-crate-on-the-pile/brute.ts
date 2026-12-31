function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  if (lines.length > 3000) throw new Error("Too many lines for this way")
  let pile: number[] = []
  const answers: string[] = []
  for (const line of lines) {
    const [action, weight] = line.split(" ")
    if (action === "put") pile = [...pile, Number(weight)]
    if (action === "take") pile = pile.slice(0, -1)
    if (action === "ask") answers.push(pile.length ? String([...pile].sort((a, b) => a - b)[0]) : "none")
  }
  return answers.join("\n")
}
