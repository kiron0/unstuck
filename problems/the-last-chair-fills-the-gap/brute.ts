function solve(input: string) {
  const [[n], ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 3000) throw new Error("Too many events for this way")
  const row: number[] = []
  const answers: number[] = []
  for (const [kind, value] of events) {
    const at = row.indexOf(value)
    if (kind === 1 && at < 0) row.push(value)
    if (kind === 2 && at >= 0) {
      row[at] = row[row.length - 1]
      row.length--
    }
    if (kind === 3) answers.push(value <= row.length ? row[value - 1] : 0)
  }
  return answers.join("\n")
}
