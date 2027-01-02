function solve(input: string) {
  const [, first, second] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const front = first.reduce((all, card) => all ^ card, 0)
  const back = second.reduce((all, card) => all ^ card, 0)
  return front & back
}
