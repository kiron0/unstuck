function solve(input: string) {
  const [[n, q], ...events] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  if (n * q > 20000000) throw new Error("Too many houses and events for this way")
  const sweets = Array<number>(n + 1).fill(0)
  const answers: number[] = []
  for (const [kind, a, b] of events) {
    let sum = 0
    for (let house = a; house <= b; house++) {
      if (kind === 1) sweets[house] += house - a + 1
      else sum += sweets[house]
    }
    if (kind === 2) answers.push(sum)
  }
  return answers.join("\n")
}
