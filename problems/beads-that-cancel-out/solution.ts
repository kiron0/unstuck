function solve(input: string) {
  const [[, first], values, after] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const last = new Map<number, number>()
  let sum = 0
  for (let bead = first; bead !== 0; bead = after[bead - 1]) {
    sum += values[bead - 1]
    last.set(sum, bead)
  }

  const stay: number[] = []
  let total = 0
  let place = last.get(0) ?? 0
  while (true) {
    const bead = place === 0 ? first : after[place - 1]
    if (bead === 0) break
    stay.push(bead)
    total += values[bead - 1]
    place = last.get(total)!
  }

  return stay.length > 0 ? stay.join(" ") : 0
}
