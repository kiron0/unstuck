function solve(input: string) {
  const [[r, c, q], ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (q > 3000) throw new Error("Too many events for this way")
  const crossings = new Map<number, number>()
  const answers: number[] = []
  for (const [kind, first, second, third, fourth] of events) {
    if (kind === 1) {
      crossings.set(first * 10000 + second, third)
      continue
    }
    let sum = 0
    for (const [place, count] of crossings) {
      const y = Math.floor(place / 10000)
      const x = place % 10000
      if (y >= first && y <= third && x >= second && x <= fourth) sum += count
    }
    answers.push(sum)
  }
  return answers.join("\n")
}
