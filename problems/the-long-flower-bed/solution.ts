function solve(input: string) {
  const [[n], ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  const litres = new Float64Array(n + 1)
  const extra = new Float64Array(n + 1)
  const begin = (place: number, v: number) => {
    for (let i = place; i <= n; i += i & -i) {
      litres[i] += v
      extra[i] += v * (place - 1)
    }
  }
  const upTo = (place: number) => {
    let sum = 0
    for (let i = place; i > 0; i -= i & -i) {
      sum += litres[i] * place - extra[i]
    }
    return sum
  }

  const answers: number[] = []
  for (const [kind, l, r, v] of events) {
    if (kind === 1) {
      begin(l, v)
      begin(r + 1, -v)
    } else {
      answers.push(upTo(r) - upTo(l - 1))
    }
  }

  return answers.join("\n")
}
