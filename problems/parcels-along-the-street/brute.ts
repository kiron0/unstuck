function solve(input: string) {
  const [first, street, ...lines] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)
  if (n * q > 10000000) throw new Error("Too many houses for this way")
  const houses = [...street]
  const answers: number[] = []
  for (const line of lines) {
    const [kind, a, b] = line.split(" ").map(Number)
    if (kind === 1) {
      houses[a - 1] = houses[a - 1] === "P" ? "W" : "P"
      continue
    }
    let bag = 0
    let done = 0
    for (let i = a - 1; i < b; i++) {
      if (houses[i] === "P") bag++
      else if (bag) {
        bag--
        done++
      }
    }
    answers.push(done)
  }
  return answers.join("\n")
}
