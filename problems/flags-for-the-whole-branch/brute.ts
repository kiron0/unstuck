function solve(input: string) {
  const [[n, q], start, above, ...messages] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 4000000) throw new Error("Too many steps for this way")
  const colours = [0, ...start]
  const answers: number[] = []
  for (const [kind, top, colour] of messages) {
    const inside = new Set([top])
    for (let group = top + 1; group <= n; group++) {
      if (inside.has(above[group - 2])) inside.add(group)
    }
    if (kind === 1) for (const group of inside) colours[group] = colour
    else answers.push(new Set([...inside].map((group) => colours[group])).size)
  }
  return answers.join("\n")
}
