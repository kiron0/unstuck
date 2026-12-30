function solve(input: string) {
  const [, ...lines] = input.trim().split("\n")
  const games = lines.filter((_, i) => i % 2).map((line) => line.split(" ").map(Number))

  return games.map((bowls) => 0).join("\n")
}
