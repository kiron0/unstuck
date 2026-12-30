function solve(input: string) {
  const [first, second, ...lines] = input.trim().split("\n")
  const [n, q] = first.split(" ").map(Number)
  if (n * q > 2000000) throw new Error("Too many tanks for this way")
  const tanks = second.split(" ").map(Number)
  const answers: number[] = []
  for (const line of lines) {
    const [kind, one, other] = line.split(" ")
    if (kind === "set") tanks[Number(one) - 1] = Number(other)
    else answers.push(tanks.filter((tank) => tank >= Number(one) && tank <= Number(other)).length)
  }
  return answers.join("\n")
}
