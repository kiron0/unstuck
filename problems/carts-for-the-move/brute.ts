function solve(input: string) {
  const [[q], ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (q > 3000) throw new Error("Too many events for this way")
  const offers: number[][] = []
  const answers: number[] = []
  for (const [kind, a, b] of events) {
    if (kind === 1) offers.push([a, b])
    else answers.push(Math.min(...offers.map(([fixed, rate]) => fixed + rate * a)))
  }
  return answers.join("\n")
}
