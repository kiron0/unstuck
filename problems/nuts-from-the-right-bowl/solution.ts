function solve(input: string) {
  const [, ...bowls] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const values = bowls.map(([nuts, limit]) => nuts % (limit + 1))
  const total = values.reduce((all, value) => all ^ value, 0)

  for (let i = 0; i < bowls.length; i++) {
    const [nuts, limit] = bowls[i]
    const wanted = total ^ values[i]
    const amount = (values[i] - wanted + limit + 1) % (limit + 1)
    if (wanted <= limit && amount > 0 && amount <= nuts) return `${i + 1} ${amount}`
  }

  return "0 0"
}
