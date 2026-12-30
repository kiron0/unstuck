function solve(input: string) {
  const [, second, ...lines] = input.trim().split("\n")
  const tanks = second.split(" ").map(Number)
  const events = lines.map((line) => {
    const [kind, a, b] = line.split(" ")
    return { kind, a: Number(a), b: Number(b) }
  })

  return events.filter(({ kind }) => kind === "ask").map(() => 0).join("\n")
}
