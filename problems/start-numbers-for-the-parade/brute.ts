function solve(input: string) {
  const [[n], ...rules] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n > 7) throw new Error("Too many plans for this way")

  function visit(numbers: number[]): number[] | null {
    const fits = rules.every(([a, b]) => {
      const first = numbers[a - 1]
      const second = numbers[b - 1]
      return first === undefined || second === undefined || first < second
    })
    if (!fits) return null
    if (numbers.length === n) return numbers
    for (let number = 1; number <= n; number++) {
      if (numbers.includes(number)) continue
      const plan = visit([...numbers, number])
      if (plan) return plan
    }
    return null
  }

  return visit([])!.join(" ")
}
