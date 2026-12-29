function solve(input: string) {
  const [[n, q], ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 5000000) throw new Error("Too many plants for this way")
  const plants = Array<number>(n + 1).fill(0)
  const answers: number[] = []
  for (const [kind, l, r, v] of events) {
    let sum = 0
    for (let i = l; i <= r; i++) {
      if (kind === 1) plants[i] += v
      else sum += plants[i]
    }
    if (kind === 2) answers.push(sum)
  }
  return answers.join("\n")
}
