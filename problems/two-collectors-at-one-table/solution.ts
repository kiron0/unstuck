function solve(input: string) {
  const [, mine, theirs] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const order = mine.map((_, i) => i).sort((i, j) => mine[j] + theirs[j] - mine[i] - theirs[i])
  return order.reduce((lead, thing, turn) => lead + (turn % 2 === 0 ? mine[thing] : -theirs[thing]), 0)
}
