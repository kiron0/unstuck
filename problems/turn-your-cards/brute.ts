function solve(input: string) {
  const [sizes, letters, ...lines] = input.trim().split("\n")
  const [n, q] = sizes.split(" ").map(Number)
  if (n * q > 5000000) throw new Error("Too many fans for this way")
  const cards = [...letters]
  const answers: number[] = []
  for (const line of lines) {
    const [type, from, to] = line.split(" ").map(Number)
    if (type === 1) for (let i = from - 1; i < to; i++) cards[i] = cards[i] === "R" ? "W" : "R"
    else answers.push(Math.max(...cards.slice(from - 1, to).join("").split("W").map((run) => run.length)))
  }
  return answers.join("\n")
}
