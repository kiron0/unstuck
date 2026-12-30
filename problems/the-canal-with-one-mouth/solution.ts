function solve(input: string) {
  const [, plan] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  const canal: number[] = []
  const moves: string[] = []
  let arrived = 0

  for (const boat of plan) {
    for (let next = arrived + 1; next <= boat; next++) {
      canal.push(next)
      moves.push("i")
    }
    arrived = Math.max(arrived, boat)
    if (canal.pop() !== boat) return boat
    moves.push("o")
  }

  return moves.join("")
}
