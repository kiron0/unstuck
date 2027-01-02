function solve(input: string) {
  const [, ...games] = input.trim().split("\n").map((line) => line.split(" ").map(Number))

  return games.map(([n, k]) => 0).join("\n")
}
