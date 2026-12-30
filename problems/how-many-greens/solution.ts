function solve(input: string) {
  const [, ...questions] = input.trim().split("\n").map(Number)
  const most = questions.reduce((one, other) => Math.max(one, other))
  const free = Int32Array.from({ length: most + 1 }, (_, i) => i)
  const totals = new Float64Array(most + 1)

  for (let p = 2; p <= most; p++) {
    if (free[p] < p) continue
    for (let i = p; i <= most; i += p) free[i] -= free[i] / p
  }
  for (let i = 1; i <= most; i++) totals[i] = totals[i - 1] + free[i]

  return questions.map((n) => 2 * totals[n] - 1).join("\n")
}
