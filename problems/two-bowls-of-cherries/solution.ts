function solve(input: string) {
  const [, ...games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))
  return games.map(([one, other]) => winner(Math.max(one, other), Math.min(one, other), "first", "second")).join("\n")
}

function winner(large: number, small: number, turn: string, next: string): string {
  if (large >= 2 * small || large === small) return turn
  return winner(small, large - small, next, turn)
}
